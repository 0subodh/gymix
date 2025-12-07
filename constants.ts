
import { Member, MemberStatus, RiskLevel, Invoice, ClassSession, ComplianceRecord, Trainer, Product, WorkoutPlan, FoodLogEntry } from './types';

export const MOCK_MEMBERS: Member[] = [
  {
    id: 'M001',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    status: MemberStatus.Active,
    joinDate: '2023-01-15',
    lastVisit: '2023-10-25',
    plan: 'Annual Gold',
    churnRiskScore: 12,
    riskLevel: RiskLevel.Low,
    outstandingBalance: 0
  },
  {
    id: 'M002',
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    phone: '+91 98765 43211',
    status: MemberStatus.Active,
    joinDate: '2023-06-10',
    lastVisit: '2023-10-20',
    plan: 'Quarterly Silver',
    churnRiskScore: 45,
    riskLevel: RiskLevel.Medium,
    outstandingBalance: 0
  },
  {
    id: 'M003',
    name: 'Rohan Gupta',
    email: 'rohan.gupta@example.com',
    phone: '+91 98765 43212',
    status: MemberStatus.Pending,
    joinDate: '2023-09-01',
    lastVisit: '2023-09-15',
    plan: 'Monthly Bronze',
    churnRiskScore: 88,
    riskLevel: RiskLevel.Critical,
    outstandingBalance: 1500
  },
  {
    id: 'M004',
    name: 'Ananya Singh',
    email: 'ananya.s@example.com',
    phone: '+91 98765 43213',
    status: MemberStatus.Active,
    joinDate: '2023-08-15',
    lastVisit: '2023-10-26',
    plan: 'Annual Gold',
    churnRiskScore: 25,
    riskLevel: RiskLevel.Low,
    outstandingBalance: 0
  },
  {
    id: 'M005',
    name: 'Vikram Malhotra',
    email: 'vikram.m@example.com',
    phone: '+91 98765 43214',
    status: MemberStatus.Frozen,
    joinDate: '2022-11-20',
    lastVisit: '2023-08-01',
    plan: 'Annual Platinum',
    churnRiskScore: 65,
    riskLevel: RiskLevel.High,
    outstandingBalance: 0
  }
];

export const MOCK_INVOICES: Invoice[] = [
  { id: 'INV-2023-001', memberId: 'M001', memberName: 'Aarav Sharma', amount: 15000, gstAmount: 2700, date: '2023-10-01', status: 'Paid', type: 'Subscription' },
  { id: 'INV-2023-002', memberId: 'M003', memberName: 'Rohan Gupta', amount: 1500, gstAmount: 270, date: '2023-10-05', status: 'Overdue', type: 'Subscription' },
  { id: 'INV-2023-003', memberId: 'M002', memberName: 'Priya Patel', amount: 5000, gstAmount: 900, date: '2023-10-10', status: 'Paid', type: 'PT' },
  { id: 'INV-2023-004', memberId: 'M004', memberName: 'Ananya Singh', amount: 2000, gstAmount: 360, date: '2023-10-12', status: 'Unpaid', type: 'Merchandise' },
];

export const MOCK_SESSIONS: ClassSession[] = [
  { id: 'S01', title: 'HIIT Morning Blast', trainer: 'Coach Kabir', time: '06:00 AM', duration: 45, capacity: 20, enrolled: 18, location: 'Studio A', type: 'Group' },
  { id: 'S02', title: 'Yoga for Beginners', trainer: 'Meera Ji', time: '07:30 AM', duration: 60, capacity: 15, enrolled: 12, location: 'Studio B', type: 'HybridStream' },
  { id: 'S03', title: 'Power Lifting', trainer: 'Coach Kabir', time: '05:00 PM', duration: 90, capacity: 10, enrolled: 10, location: 'Weight Room', type: 'Group' },
  { id: 'S04', title: 'Zumba Party', trainer: 'Sanya', time: '06:30 PM', duration: 60, capacity: 25, enrolled: 22, location: 'Studio A', type: 'HybridStream' },
];

export const MOCK_COMPLIANCE: ComplianceRecord[] = [
  { id: 'C01', period: 'Sep 2023', type: 'GST', status: 'Filed', amount: 45000 },
  { id: 'C02', period: 'Sep 2023', type: 'PF', status: 'Filed', amount: 12500 },
  { id: 'C03', period: 'Sep 2023', type: 'ESI', status: 'Filed', amount: 3200 },
  { id: 'C04', period: 'Oct 2023', type: 'GST', status: 'Pending', amount: 52000 },
  { id: 'C05', period: 'Oct 2023', type: 'PF', status: 'Overdue', amount: 13000 },
];

export const MOCK_TRAINERS: Trainer[] = [
  { id: 'T001', name: 'Coach Kabir', specialization: 'Strength & HIIT', status: 'Active', rating: 4.9, activeClients: 12, totalSessions: 145, email: 'kabir@gym.com' },
  { id: 'T002', name: 'Meera Ji', specialization: 'Yoga & Wellness', status: 'Active', rating: 4.8, activeClients: 8, totalSessions: 98, email: 'meera@gym.com' },
  { id: 'T003', name: 'Sanya', specialization: 'Zumba & Cardio', status: 'Busy', rating: 4.7, activeClients: 15, totalSessions: 112, email: 'sanya@gym.com' },
  { id: 'T004', name: 'Vikram Singh', specialization: 'Rehabilitation', status: 'On Leave', rating: 4.9, activeClients: 4, totalSessions: 32, email: 'vikram.s@gym.com' },
];

export const MOCK_PRODUCTS: Product[] = [
  { id: 'P001', name: 'Whey Protein Isolate', category: 'Supplement', price: 2500, stock: 45, description: 'Chocolate Flavor, 1kg Tub', imageUrl: 'protein' },
  { id: 'P002', name: 'BCAA Energy', category: 'Supplement', price: 1200, stock: 20, description: 'Watermelon Flavor, 30 Servings', imageUrl: 'bcaa' },
  { id: 'P003', name: 'Gym Shark Shaker', category: 'Gear', price: 350, stock: 100, description: 'Leak-proof, 700ml', imageUrl: 'shaker' },
  { id: 'P004', name: 'Protein Bar Box', category: 'Snack', price: 1500, stock: 15, description: 'Peanut Butter, Pack of 12', imageUrl: 'bars' },
  { id: 'P005', name: 'Lifting Straps', category: 'Gear', price: 600, stock: 30, description: 'Cotton padded, Heavy duty', imageUrl: 'straps' },
  { id: 'P006', name: 'Pre-Workout Igniter', category: 'Supplement', price: 1800, stock: 8, description: 'Fruit Punch, High Stim', imageUrl: 'preworkout' },
];

export const MOCK_WORKOUTS: WorkoutPlan[] = [
  {
    id: 'WP001',
    title: 'Beginner Foundation',
    level: 'Beginner',
    goal: 'General Fitness',
    durationWeeks: 4,
    daysPerWeek: 3,
    description: 'A perfect starting point to learn proper form and build base strength.',
    exercises: [
      {
        name: 'Bodyweight Squats',
        sets: 3,
        reps: '10-12',
        notes: 'Focus on form. Keep weight on heels.',
        detailedInstructions: [
          'Stand with feet slightly wider than shoulder-width apart.',
          'Keep your chest up, shoulders back, and core engaged.',
          'Initiate the movement by sending your hips back as if sitting in a chair.',
          'Lower yourself until your thighs are at least parallel to the floor.',
          'Drive through your heels to return to the starting position.'
        ],
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
      },
      { 
        name: 'Goblet Squats', 
        sets: 3, 
        reps: '10-12', 
        notes: 'Keep chest up, use a light dumbbell.',
        detailedInstructions: [
          'Hold a dumbbell vertically against your chest with both hands cupping the top.',
          'Set your feet slightly wider than shoulder-width apart.',
          'Lower into a squat while keeping your elbows inside your knees.',
          'Push back up to the starting position, keeping the weight close to your chest.'
        ],
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'
      },
      { 
        name: 'Push-Ups (or Kneeling)', 
        sets: 3, 
        reps: '8-10', 
        notes: 'Keep body in a straight line.',
        detailedInstructions: [
          'Start in a high plank position with hands slightly wider than shoulders.',
          'Engage your core and glutes to keep your body in a straight line.',
          'Lower your body until your chest nearly touches the floor.',
          'Push back up explosively to the start. Drop to knees if needed for better form.'
        ]
      },
      { 
        name: 'Dumbbell Rows', 
        sets: 3, 
        reps: '10 per arm', 
        notes: 'Keep back flat.',
        detailedInstructions: [
          'Place one knee and one hand on a bench for support.',
          'Hold a dumbbell in the other hand, letting it hang straight down.',
          'Pull the dumbbell up towards your hip, squeezing your shoulder blade.',
          'Lower the weight slowly back down with control.'
        ]
      },
      { 
        name: 'Plank Hold', 
        sets: 3, 
        reps: '30 seconds', 
        notes: 'Engage core, do not let hips sag.',
        detailedInstructions: [
          'Place forearms on the floor, elbows directly under your shoulders.',
          'Extend legs back, balancing on balls of feet.',
          'Keep body in a straight line from head to heels.',
          'Brace core tight as if about to be punched in the stomach. Hold.'
        ]
      },
      { 
        name: 'Walking Lunges', 
        sets: 2, 
        reps: '10 per leg', 
        notes: 'Step forward, keep balance.',
        detailedInstructions: [
          'Stand tall with feet hip-width apart.',
          'Step forward with one leg and lower your hips until both knees are bent at 90 degrees.',
          'Push off the front foot to bring the back foot forward into the next step.',
          'Keep your torso upright throughout the movement.'
        ]
      }
    ]
  },
  {
    id: 'WP002',
    title: 'Lean & Shred (Fat Loss)',
    level: 'Intermediate',
    goal: 'Weight Loss',
    durationWeeks: 6,
    daysPerWeek: 4,
    description: 'High intensity circuit training designed to burn calories and retain muscle.',
    exercises: [
      { 
        name: 'Jump Squats', 
        sets: 4, 
        reps: '15', 
        notes: 'Explosive movement.',
        detailedInstructions: [
          'Stand with feet shoulder-width apart.',
          'Perform a standard squat, lowering your hips.',
          'Explosively jump upwards, extending hips, knees, and ankles.',
          'Land softly on the balls of your feet and immediately transition into the next squat.'
        ]
      },
      { 
        name: 'Burpees', 
        sets: 3, 
        reps: '12', 
        notes: 'Full body movement, keep pace up.',
        detailedInstructions: [
          'Stand tall, then drop into a squat position with hands on the floor.',
          'Kick your feet back into a plank position.',
          'Perform a push-up, touching chest to floor.',
          'Jump your feet back to your hands.',
          'Explosively jump into the air with hands overhead.'
        ]
      },
      { 
        name: 'Kettlebell Swings', 
        sets: 4, 
        reps: '20', 
        notes: 'Drive with hips, not arms.',
        detailedInstructions: [
          'Stand with feet wider than shoulder-width, kettlebell between feet.',
          'Hinge at the hips to grip the handle, keeping back flat.',
          'Hike the bell back between legs.',
          'Snap hips forward explosively to swing the bell to chest height.',
          'Let gravity bring the bell back down between legs for the next rep.'
        ]
      },
      { 
        name: 'Mountain Climbers', 
        sets: 3, 
        reps: '45 seconds', 
        notes: 'Fast pace.',
        detailedInstructions: [
          'Start in a high plank position.',
          'Drive one knee towards your chest while keeping the other leg extended.',
          'Quickly switch legs in a running motion.',
          'Keep hips level and core engaged throughout.'
        ]
      },
      { 
        name: 'Battle Ropes', 
        sets: 3, 
        reps: '30 seconds', 
        notes: 'Alternating waves.',
        detailedInstructions: [
          'Stand with feet shoulder-width apart, knees slightly bent.',
          'Hold one rope handle in each hand.',
          'Create waves by alternating lifting and slamming each arm.',
          'Keep your core tight and maintain a consistent rhythm.'
        ]
      }
    ]
  },
  {
    id: 'WP003',
    title: 'Classic Strength 5x5',
    level: 'Advanced',
    goal: 'Muscle Building',
    durationWeeks: 8,
    daysPerWeek: 3,
    description: 'Focus on compound movements to build raw strength and mass.',
    exercises: [
      { 
        name: 'Barbell Squat', 
        sets: 5, 
        reps: '5', 
        notes: 'Heavy weight, long rest (2-3 mins).',
        detailedInstructions: [
          'Rest barbell on your upper back (traps).',
          'Feet shoulder-width apart, toes slightly out.',
          'Brace core and inhale. Break at hips and knees simultaneously.',
          'Squat down until hip crease is below knee cap.',
          'Drive up through the mid-foot to starting position.'
        ]
      },
      { 
        name: 'Bench Press', 
        sets: 5, 
        reps: '5', 
        notes: 'Spotter recommended.',
        detailedInstructions: [
          'Lie on bench with eyes directly under the bar.',
          'Grip bar slightly wider than shoulder-width.',
          'Unrack bar and stabilize it over your chest.',
          'Lower bar to mid-chest with elbows at 45-degree angle.',
          'Press the bar back up to full lockout.'
        ]
      },
      { 
        name: 'Deadlift', 
        sets: 1, 
        reps: '5', 
        notes: 'Perfect form essential.',
        detailedInstructions: [
          'Stand with mid-foot under the bar.',
          'Bend over and grab the bar shoulder-width apart.',
          'Bend knees until shins touch the bar.',
          'Lift chest up and straighten back (remove slack).',
          'Pull bar up by extending hips and knees. Stand tall.'
        ]
      },
      { 
        name: 'Overhead Press', 
        sets: 5, 
        reps: '5', 
        notes: 'Strict press, no leg drive.',
        detailedInstructions: [
          'Stand with bar resting on front deltoids.',
          'Grip just outside shoulders, elbows slightly in front of bar.',
          'Brace core and glutes tight.',
          'Press bar vertically in a straight line until arms are locked overhead.',
          'Lower slowly back to starting position.'
        ]
      },
      { 
        name: 'Pull-ups', 
        sets: 3, 
        reps: 'Failure', 
        notes: 'Add weight if possible.',
        detailedInstructions: [
          'Grip the pull-up bar with palms facing away (overhand).',
          'Hang with arms fully extended.',
          'Pull your chest up towards the bar by driving elbows down.',
          'Squeeze lats at the top.',
          'Lower yourself back down with control.'
        ]
      }
    ]
  }
];

export const MOCK_FOOD_LOG: FoodLogEntry[] = [
  {
    id: 'FL001',
    memberId: 'M001',
    timestamp: new Date().setHours(8, 30, 0, 0).toString(),
    mealType: 'Breakfast',
    foodName: 'Oatmeal with Blueberries',
    calories: 350,
    macros: { protein: 12, carbs: 60, fat: 6 }
  },
  {
    id: 'FL002',
    memberId: 'M001',
    timestamp: new Date().setHours(13, 0, 0, 0).toString(),
    mealType: 'Lunch',
    foodName: 'Grilled Chicken Salad',
    calories: 450,
    macros: { protein: 40, carbs: 15, fat: 20 }
  },
  {
    id: 'FL003',
    memberId: 'M001',
    timestamp: new Date().setHours(16, 30, 0, 0).toString(),
    mealType: 'Snack',
    foodName: 'Almonds & Apple',
    calories: 200,
    macros: { protein: 6, carbs: 25, fat: 12 }
  },
  {
    id: 'FL004',
    memberId: 'M002',
    timestamp: new Date().setHours(9, 0, 0, 0).toString(),
    mealType: 'Breakfast',
    foodName: 'Scrambled Eggs on Toast',
    calories: 420,
    macros: { protein: 22, carbs: 35, fat: 18 }
  }
];