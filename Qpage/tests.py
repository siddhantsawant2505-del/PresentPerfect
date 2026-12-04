from django.contrib.auth.models import User
from django.test import TestCase
from rest_framework.test import APIClient
from .models import Item, Order


class PresentPerfectAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.item_luxury = Item.objects.create(
            name='Silk Scarf Set',
            description='Hand-rolled mulberry silk twill.',
            price=55.00,
            image='/images/fashion5.jpg',
            category='fashion',
            occasion='anniversary',
            tag='100% Mulberry Silk',
            rating='4.9 (185)',
        )
        self.item_choc = Item.objects.create(
            name='Gourmet Belgian Chocolate Box',
            description='Single-origin Criollo cacao pralines.',
            price=45.00,
            image='/images/chocolate1.jpg',
            category='chocolate',
            occasion='birthday',
            tag='Grand Cru',
            rating='4.9 (320)',
        )

    def test_gifts_list_and_filtering(self):
        res = self.client.get('/api/gifts/?category=chocolate&search=Pralines')
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.data['count'], 1)
        self.assertEqual(res.data['results'][0]['name'], 'Gourmet Belgian Chocolate Box')

    def test_auth_lifecycle(self):
        reg = self.client.post(
            '/api/auth/register/',
            {'username': 'vivienne', 'email': 'v@example.com', 'password': 'strongpassword123'},
            format='json',
        )
        self.assertEqual(reg.status_code, 201)

        me = self.client.get('/api/auth/me/')
        self.assertTrue(me.data['authenticated'])
        self.assertEqual(me.data['user']['username'], 'vivienne')

        out = self.client.post('/api/auth/logout/')
        self.assertEqual(out.status_code, 200)

        me_after = self.client.get('/api/auth/me/')
        self.assertFalse(me_after.data['authenticated'])

    def test_orders_accept_snake_case_and_scope_privacy(self):
        user_a = User.objects.create_user(username='patron_a', password='password123')
        user_b = User.objects.create_user(username='patron_b', password='password123')
        Order.objects.create(
            user=user_a,
            recipient_name='Secret Recipient A',
            delivery_date='2026-12-20',
            delivery_address='10 Rue de Rivoli',
            cart=[{'id': self.item_luxury.id, 'name': 'Silk Scarf Set', 'price': 55, 'quantity': 1}],
            total_amount=64.99,
        )

        # Unauthenticated GET must not expose user_a's order
        anon_get = self.client.get('/api/orders/')
        self.assertEqual(anon_get.status_code, 200)
        self.assertEqual(anon_get.data['orders'], [])

        # Different authenticated user must not see user_a's order
        self.client.force_authenticate(user=user_b)
        other_get = self.client.get('/api/orders/')
        self.assertEqual(other_get.data['orders'], [])

        # Snake_case POST creates complete order record for user_b
        create_res = self.client.post(
            '/api/orders/',
            {
                'recipient_name': 'Lady Camille',
                'delivery_date': '2026-12-25',
                'delivery_address': '42 Avenue Montaigne',
                'calligraphy_note': 'Warmest wishes',
                'cart': [{'id': self.item_choc.id, 'name': 'Gourmet Belgian Chocolate Box', 'price': 45, 'quantity': 2}],
                'total_amount': 99.99,
                'payment_method': 'Credit Card',
            },
            format='json',
        )
        self.assertEqual(create_res.status_code, 201)
        self.assertEqual(create_res.data['order']['recipient_name'], 'Lady Camille')
        self.assertEqual(create_res.data['order']['calligraphy_note'], 'Warmest wishes')
        self.assertEqual(create_res.data['order']['total_amount'], 99.99)

        # user_b sees only their own order
        own_get = self.client.get('/api/orders/')
        self.assertEqual(len(own_get.data['orders']), 1)
        self.assertEqual(own_get.data['orders'][0]['recipient_name'], 'Lady Camille')

    def test_orders_reject_empty_cart_and_invalid_total(self):
        empty_res = self.client.post('/api/orders/', {'cart': [], 'total_amount': 0}, format='json')
        self.assertEqual(empty_res.status_code, 400)

        bad_total = self.client.post(
            '/api/orders/',
            {'cart': [{'id': 1, 'quantity': 1}], 'total_amount': 'not-a-number'},
            format='json',
        )
        self.assertEqual(bad_total.status_code, 400)
