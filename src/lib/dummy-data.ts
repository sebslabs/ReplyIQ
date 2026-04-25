export interface Review {
  id: string
  platform: 'google' | 'yelp' | 'tripadvisor'
  rating: number
  reviewer: string
  businessName: string
  date: string
  status: 'pending' | 'published' | 'ignored'
  text: string
  aiReply?: string
  sentiment: 'positive' | 'neutral' | 'critical'
}

export interface Location {
  id: string
  name: string
  address: string
  platforms: ('google' | 'yelp' | 'tripadvisor')[]
  status: 'active' | 'inactive'
}

export const locations: Location[] = [
  {
    id: '1',
    name: 'Smile Dental Clinic',
    address: 'Koralawella, Moratuwa',
    platforms: ['google', 'yelp'],
    status: 'active',
  },
  {
    id: '2',
    name: 'PhysioPlus Rehabilitation Centre',
    address: 'Colombo 07',
    platforms: ['google'],
    status: 'active',
  },
  {
    id: '3',
    name: 'Grand View Hotel',
    address: 'Galle',
    platforms: ['google', 'tripadvisor'],
    status: 'active',
  },
]

export const reviews: Review[] = [
  {
    id: 'rev-1',
    platform: 'google',
    rating: 5,
    reviewer: 'John Smith',
    businessName: 'Smile Dental Clinic',
    date: '3 days ago',
    status: 'pending',
    sentiment: 'positive',
    text: 'Incredible experience at Smile Dental. The staff was incredibly professional and the treatment was painless. Highly recommend!',
    aiReply: "Thank you so much John for your kind words! We're thrilled to hear you had a painless and professional experience. Our team at Smile Dental Clinic looks forward to seeing you again soon!",
  },
  {
    id: 'rev-2',
    platform: 'yelp',
    rating: 2,
    reviewer: 'Anonymous',
    businessName: 'Smile Dental Clinic',
    date: '1 hour ago',
    status: 'pending',
    sentiment: 'critical',
    text: "The waiting time was too long and the receptionist wasn't very friendly. The doctor was great though.",
    aiReply: "We truly appreciate your honest feedback. We're sorry to hear about the wait time and your experience with our reception. We're glad you liked the doctor, and we'll use your comments to improve our service.",
  },
  {
    id: 'rev-3',
    platform: 'google',
    rating: 5,
    reviewer: 'James P.',
    businessName: 'PhysioPlus Rehabilitation Centre',
    date: '4 min ago',
    status: 'published',
    sentiment: 'positive',
    text: 'The physiotherapists here are top-notch. Helped me recover from my sports injury faster than expected.',
    aiReply: "Thanks James! We're glad our team could assist in your speedy recovery. It was a pleasure working with you!",
  },
  {
    id: 'rev-4',
    platform: 'tripadvisor',
    rating: 4,
    reviewer: 'Nadia R.',
    businessName: 'Grand View Hotel',
    date: '2 days ago',
    status: 'published',
    sentiment: 'positive',
    text: 'Beautiful views and very clean rooms. The breakfast spread was impressive.',
    aiReply: "Thank you Nadia! We're happy you enjoyed the views and our breakfast. Hope to welcome you back to Grand View Hotel soon!",
  },
  {
    id: 'rev-5',
    platform: 'google',
    rating: 1,
    reviewer: 'David W.',
    businessName: 'Grand View Hotel',
    date: '5 hours ago',
    status: 'pending',
    sentiment: 'critical',
    text: 'Room was not ready when we arrived, and the heating was broken.',
    aiReply: "Dear David, we sincerely apologize for the inconvenience. This is not the standard we strive for. Our management would like to discuss this further with you to make things right.",
  },
]

export const stats = [
  { label: 'Total Reviews', value: 248, trend: '+12 this week', status: 'up' },
  { label: 'Pending Replies', value: 7, badge: 'amber' },
  { label: 'Published This Week', value: 34 },
  { label: 'Average Rating', value: 4.6, isRating: true },
]

export const activities = [
  { type: 'review', text: 'New ⭐⭐⭐⭐⭐ review from James P. on Google', time: '4min ago', status: 'positive' },
  { type: 'publish', text: 'Reply published to Smile Dental review', time: '22min ago', status: 'neutral' },
  { type: 'review', text: 'New ⭐⭐ review from anonymous on Yelp', time: '1hr ago', status: 'critical' },
  { type: 'draft', text: 'Reply draft ready for PhysioPlus review', time: '2hr ago', status: 'neutral' },
  { type: 'approval', text: 'Sarah K. approved a reply', time: '3hr ago', status: 'neutral' },
]
