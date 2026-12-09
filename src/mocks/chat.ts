/* TEMPORARY: mock data for screenshotting the chat pages without a real backend/auth. Safe to delete. */
import { DateTime } from 'luxon';
import { Currency, MessageType, OrderStatus, UserRole } from '@enums';
import { CartItem, Company, Conversation, Media, Message, Order, Product, User } from '@models';

export const mockCompany = new Company({
  id: 1,
  name: 'Northwind Trading',
  email: 'contact@example.com',
  photo: new Media({ id: 1, name: 'Northwind Trading logo', link: '/images/mock-company-logo.svg' })
});

export const mockProfile = new User({
  id: 1,
  firstName: 'Elena',
  lastName: 'Popova',
  phone: '+34 600 000000',
  roleID: UserRole.COMPANY_ADMIN,
  companyID: 1,
  company: mockCompany
});

function customer(id: number, firstName: string, lastName: string, phone: string): User {
  return new User({ id, firstName, lastName, phone, roleID: UserRole.USER, companyID: undefined });
}

/* Phone format: +[country code] [3 digits] [7 digits], e.g. +39 123 1234567 */
const anna = customer(101, 'Anna', 'Whitfield', '+33 600 000001');
const marco = customer(102, 'Marco', 'Bellucci', '+39 300 0000002');
const james = customer(103, 'James', 'Carter', '+44 700 0000003');
const sofia = customer(104, 'Sofia', 'Martinez', '+34 600 000004');
const david = customer(105, 'David', 'Chen', '+1 305 5550105');

function usualMessage(
  id: number,
  conversationID: number,
  sender: User,
  text: string,
  minutesAgo: number
): Message {
  return new Message({
    id,
    conversationID,
    type: MessageType.USUAL,
    text,
    sender,
    senderID: sender.id,
    isRead: true,
    createdAt: DateTime.local()
      .minus({ minutes: minutesAgo }),
    updatedAt: DateTime.local()
      .minus({ minutes: minutesAgo })
  });
}

function orderMessage(id: number, conversationID: number, sender: User, order: Order, minutesAgo: number): Message {
  return new Message({
    id,
    conversationID,
    type: MessageType.ORDER,
    text: '',
    sender,
    senderID: sender.id,
    order,
    isRead: true,
    createdAt: DateTime.local()
      .minus({ minutes: minutesAgo }),
    updatedAt: DateTime.local()
      .minus({ minutes: minutesAgo })
  });
}

const MOCK_LOCATION_NAME = 'Marina Dock 4, Port Example, France';

function mockOrder(id: number, customerUser: User, yachtName: string, shippingDate?: DateTime): Order {
  return new Order({
    id,
    status: OrderStatus.PENDING,
    locationName: MOCK_LOCATION_NAME,
    shippingDate: shippingDate ?? DateTime.local()
      .plus({ days: 1, hours: 2 }),
    shippingPrice: 15,
    note: '',
    yachtName,
    yachtLength: '24m',
    vat: 20,
    customer: customerUser,
    currencyID: Currency.EUR,
    cart: [
      new CartItem({
        id: 1,
        productID: 1,
        count: 2,
        product: new Product({ id: 1, name: 'Champagne Bollinger', price: 65, currencyID: Currency.EUR })
      }),
      new CartItem({
        id: 2,
        productID: 2,
        count: 1,
        product: new Product({ id: 2, name: 'Fresh Seafood Platter', price: 90, currencyID: Currency.EUR })
      })
    ]
  });
}

export const mockConversations: Array<Conversation> = [
  new Conversation({
    id: 1,
    unreadMessagesCount: 2,
    customer: anna,
    company: mockCompany,
    lastMessage: usualMessage(1, 1, mockProfile, 'Sure, we can have it ready by 4pm tomorrow!', 5)
  }),
  new Conversation({
    id: 2,
    unreadMessagesCount: 0,
    customer: marco,
    company: mockCompany,
    lastMessage: orderMessage(2, 2, marco, mockOrder(1002, marco, 'Aurelia'), 40)
  }),
  new Conversation({
    id: 3,
    unreadMessagesCount: 1,
    customer: james,
    company: mockCompany,
    lastMessage: usualMessage(3, 3, james, 'Do you have any fresh oysters left for today?', 120)
  }),
  new Conversation({
    id: 4,
    unreadMessagesCount: 0,
    customer: sofia,
    company: mockCompany,
    lastMessage: usualMessage(4, 4, mockProfile, 'Thank you for the order, see you soon!', 60 * 5)
  }),
  new Conversation({
    id: 5,
    unreadMessagesCount: 0,
    customer: david,
    company: mockCompany,
    lastMessage: usualMessage(5, 5, david, 'Perfect, thanks a lot!', 60 * 26)
  })
];

/* Newest first (matches API ordering: created_at desc), rendered bottom-up via column-reverse. */
export const mockMessagesByConversation: Record<number, Array<Message>> = {
  1: [
    usualMessage(104, 1, mockProfile, 'Sure, we can have it ready by 4pm tomorrow!', 5),
    usualMessage(103, 1, anna, 'Great, could you also confirm delivery time?', 15),
    usualMessage(102, 1, mockProfile, 'Hi Anna! Yes, everything is in stock. We can drop it off at Marina Dock 4 around 4pm tomorrow.', 25),
    orderMessage(
      105,
      1,
      anna,
      mockOrder(
        1001,
        anna,
        'Serenity',
        DateTime.local()
          .plus({ days: 1 })
          .set({ hour: 16, minute: 0, second: 0, millisecond: 0 })
      ),
      30
    )
  ]
};

export function getMockConversation(id: number): Conversation | undefined {
  return mockConversations.find((item) => item.id === id);
}
