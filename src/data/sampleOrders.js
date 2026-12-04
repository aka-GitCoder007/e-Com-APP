export const SAMPLE_ORDERS = [
  {
    orderId: 'ORD-84219',
    customerDetails: {
      fullName: 'Aarav Mehta',
      phone: '9820112233',
      email: 'aarav.mehta@example.com',
      address: '14 Sea Breeze Apartments, Worli Sea Face',
      city: 'Mumbai',
      state: 'Maharashtra',
      pinCode: '400018',
    },
    items: [
      {
        productId: 'PRD-1001',
        name: 'Ivory Linen Relaxed Blazer',
        image:
          'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
        quantity: 1,
        selectedSize: 'M',
        selectedColor: 'Warm Ivory',
        originalPrice: 6999,
        sellingPrice: 5499,
      },
      {
        productId: 'PRD-1005',
        name: 'Crisp Oxford Button-Down Shirt',
        image:
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80',
        quantity: 1,
        selectedSize: 'M',
        selectedColor: 'Ivory White',
        originalPrice: 2799,
        sellingPrice: 2199,
      },
    ],
    subtotal: 9798,
    discount: 2100,
    total: 7698,
    paymentMethod: 'Cash on Delivery',
    orderStatus: 'Confirmed',
    createdAt: '2026-11-30T14:25:00.000Z',
    isDemo: true,
  },
  {
    orderId: 'ORD-84105',
    customerDetails: {
      fullName: 'Ananya Sharma',
      phone: '9811223344',
      email: 'ananya.s@example.com',
      address: '22 Parkview Residences, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pinCode: '560038',
    },
    items: [
      {
        productId: 'PRD-1008',
        name: 'Silk Slip Midi Evening Dress',
        image:
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
        quantity: 1,
        selectedSize: 'S',
        selectedColor: 'Champagne',
        originalPrice: 5499,
        sellingPrice: 4199,
      },
    ],
    subtotal: 5499,
    discount: 1300,
    total: 4199,
    paymentMethod: 'Demo Online Payment',
    orderStatus: 'Delivered',
    createdAt: '2026-11-26T11:10:00.000Z',
    isDemo: true,
  },
];

