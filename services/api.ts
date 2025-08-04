
import { Role, User, Provider, CarePlan, AvailabilitySlot, Booking, BookingStatus, JobApplication, ApplicationStatus } from '../types';

// --- MOCK DATABASE ---
let users: User[] = [
  { id: 'user-1', fullName: 'John Patient', email: 'patient@test.com', role: Role.PATIENT, createdAt: new Date().toISOString() },
  { id: 'user-2', fullName: 'Dr. Alice Smith', email: 'doctor@test.com', role: Role.DOCTOR, createdAt: new Date().toISOString() },
  { id: 'user-3', fullName: 'Nurse Ben Carter', email: 'nurse@test.com', role: Role.NURSE, createdAt: new Date().toISOString() },
  { id: 'user-4', fullName: 'Admin Eva', email: 'admin@test.com', role: Role.ADMIN, createdAt: new Date().toISOString() },
];

let providers: Provider[] = [
  {
    ...users[1],
    profile: { userId: 'user-2', specialty: 'Cardiology', bio: 'Expert in heart-related issues with over 10 years of experience.', rating: 4.8, imageUrl: 'https://cdn.pixabay.com/photo/2024/09/03/15/21/ai-generated-9019520_1280.png' },
  },
  {
    ...users[2],
    profile: { userId: 'user-3', specialty: 'Post-Surgery Care', bio: 'Specialized in providing compassionate post-operative care and rehabilitation.', rating: 4.9, imageUrl: 'https://cdn.pixabay.com/photo/2024/07/08/16/28/ai-generated-8881545_1280.jpg' },
  }
];

let carePlans: CarePlan[] = [
  { id: 'plan-1', name: 'Normal Care', description: 'Standard consultation and check-up.', duration: 30, price: 50 },
  { id: 'plan-2', name: 'Post Surgery Care', description: 'Dedicated care after a surgical procedure.', duration: 60, price: 120 },
  { id: 'plan-3', name: 'Special Care', description: 'Intensive care for chronic conditions.', duration: 90, price: 200 },
];

let availabilitySlots: AvailabilitySlot[] = [
  // Dr. Smith's slots
  { id: 'slot-1', providerId: 'user-2', startTime: new Date(Date.now() + 2 * 3600 * 1000).toISOString(), endTime: new Date(Date.now() + 2.5 * 3600 * 1000).toISOString(), isBooked: false },
  { id: 'slot-2', providerId: 'user-2', startTime: new Date(Date.now() + 3 * 3600 * 1000).toISOString(), endTime: new Date(Date.now() + 3.5 * 3600 * 1000).toISOString(), isBooked: true },
  { id: 'slot-3', providerId: 'user-2', startTime: new Date(Date.now() + 4 * 3600 * 1000).toISOString(), endTime: new Date(Date.now() + 4.5 * 3600 * 1000).toISOString(), isBooked: false },
  // Nurse Carter's slots
  { id: 'slot-4', providerId: 'user-3', startTime: new Date(Date.now() + 2 * 3600 * 1000).toISOString(), endTime: new Date(Date.now() + 3 * 3600 * 1000).toISOString(), isBooked: false },
  { id: 'slot-5', providerId: 'user-3', startTime: new Date(Date.now() + 5 * 3600 * 1000).toISOString(), endTime: new Date(Date.now() + 6 * 3600 * 1000).toISOString(), isBooked: false },
];

let bookings: Booking[] = [
    { 
        id: 'booking-1', patientId: 'user-1', providerId: 'user-2', slotId: 'slot-2', planId: 'plan-1', 
        status: BookingStatus.ACCEPTED, 
        createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(), 
        updatedAt: new Date(Date.now() - 23 * 3600 * 1000).toISOString(),
        provider: providers.find(p => p.id === 'user-2'),
        patient: users.find(u => u.id === 'user-1'),
        slot: availabilitySlots.find(s => s.id === 'slot-2'),
        plan: carePlans.find(p => p.id === 'plan-1')
    }
];

let applications: JobApplication[] = [
    {id: 'app-1', name: 'Dr. Jane Doe', email: 'jane.doe@example.com', phone: '123-456-7890', roleApplied: Role.DOCTOR, specialty: 'Pediatrics', experience: '5 years', coverNote: 'Eager to join a dynamic team.', resumePath: 'path/to/resume.pdf', status: ApplicationStatus.REVIEWED, submittedAt: new Date().toISOString()}
];
// --- END MOCK DATABASE ---

const simulateDelay = <T,>(data: T): Promise<T> => new Promise(res => setTimeout(() => res(data), 500));

// --- API FUNCTIONS ---

export const api = {
  login: async (email: string): Promise<User> => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      return simulateDelay(user);
    }
    throw new Error('User not found');
  },

  signup: async (fullName: string, email: string): Promise<User> => {
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error('Email already in use');
    }
    const newUser: User = {
        id: `user-${Date.now()}`,
        fullName,
        email,
        role: Role.PATIENT,
        createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    return simulateDelay(newUser);
  },

  getProviders: async (): Promise<Provider[]> => simulateDelay(providers),

  getCarePlans: async (): Promise<CarePlan[]> => simulateDelay(carePlans),

  getProviderAvailability: async (providerId: string): Promise<AvailabilitySlot[]> => {
    const providerSlots = availabilitySlots.filter(s => s.providerId === providerId && !s.isBooked && new Date(s.startTime) > new Date());
    return simulateDelay(providerSlots);
  },

  createBooking: async (patientId: string, providerId: string, slotId: string, planId: string): Promise<Booking> => {
    const slot = availabilitySlots.find(s => s.id === slotId);
    if (!slot || slot.isBooked) {
      throw new Error('Slot is not available');
    }
    slot.isBooked = true;
    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      patientId,
      providerId,
      slotId,
      planId,
      status: BookingStatus.PENDING,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    bookings.push(newBooking);
    return simulateDelay(newBooking);
  },

  getUserBookings: async (userId: string, role: Role): Promise<Booking[]> => {
    let userBookings: Booking[] = [];
    if (role === Role.PATIENT) {
        userBookings = bookings.filter(b => b.patientId === userId);
    } else if (role === Role.DOCTOR || role === Role.NURSE) {
        userBookings = bookings.filter(b => b.providerId === userId);
    }

    const populatedBookings = userBookings.map(b => ({
        ...b,
        provider: providers.find(p => p.id === b.providerId),
        patient: users.find(u => u.id === b.patientId),
        slot: availabilitySlots.find(s => s.id === b.slotId),
        plan: carePlans.find(p => p.id === b.planId)
    }));
    
    return simulateDelay(populatedBookings);
  },
  
  updateBookingStatus: async (bookingId: string, status: BookingStatus): Promise<Booking> => {
     const booking = bookings.find(b => b.id === bookingId);
     if (!booking) {
         throw new Error("Booking not found");
     }
     booking.status = status;
     booking.updatedAt = new Date().toISOString();
     if(status === BookingStatus.CANCELLED) {
         const slot = availabilitySlots.find(s => s.id === booking.slotId);
         if(slot) slot.isBooked = false;
     }
     return simulateDelay(booking);
  },
  
  // --- Admin Functions ---
  getAllBookings: async (): Promise<Booking[]> => {
      const populatedBookings = bookings.map(b => ({
          ...b,
          provider: providers.find(p => p.id === b.providerId),
          patient: users.find(u => u.id === b.patientId),
          slot: availabilitySlots.find(s => s.id === b.slotId),
          plan: carePlans.find(p => p.id === b.planId)
      }));
      return simulateDelay(populatedBookings);
  },
  
  getAllProviders: async (): Promise<Provider[]> => simulateDelay(providers),
  
  getAllApplications: async (): Promise<JobApplication[]> => simulateDelay(applications),

  updateApplicationStatus: async(applicationId: string, status: ApplicationStatus): Promise<JobApplication> => {
      const app = applications.find(a => a.id === applicationId);
      if(!app) throw new Error("Application not found");
      app.status = status;
      return simulateDelay(app);
  },
  
  submitApplication: async(data: Omit<JobApplication, 'id' | 'status' | 'submittedAt' | 'resumePath'>): Promise<JobApplication> => {
      const newApp: JobApplication = {
          ...data,
          id: `app-${Date.now()}`,
          status: ApplicationStatus.SUBMITTED,
          submittedAt: new Date().toISOString(),
          resumePath: 'simulated/path/to/resume.pdf'
      };
      applications.push(newApp);
      return simulateDelay(newApp);
  }
};
