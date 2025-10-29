/**
 * Rich Text Blog Posts for STERA Pharmacy
 * Block-based content structure with embedded images, quotes, and callouts
 */

export type ContentBlock =
  | { type: 'paragraph'; content: string }
  | { type: 'heading'; level: 2 | 3; content: string }
  | { type: 'image'; src: string; alt: string; caption?: string; credit?: string }
  | { type: 'quote'; content: string; author?: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'callout'; variant: 'info' | 'warning' | 'tip'; title: string; content: string }
  | { type: 'cta'; text: string; buttonText: string; href: string };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  author: {
    name: string;
    role: string;
    image: string;
    credentials?: string;
  };
  publishedDate: string;
  readTime: string;
  category: string;
  tags: string[];
  heroImage: {
    src: string;
    alt: string;
    caption?: string;
  };
  content: ContentBlock[];
  relatedPosts?: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'understanding-prescriptions',
    title: 'Understanding Your Prescription: A Complete Guide',
    excerpt: 'Learn how to read and understand your medication labels, dosage instructions, and important safety information.',
    author: {
      name: 'Dr. Sarah Kimani',
      role: 'Chief Pharmacist',
      image: '/attached_assets/stock_images/team_of_pharmacists__de800946.jpg',
      credentials: 'BPharm, RPh',
    },
    publishedDate: '2025-10-15',
    readTime: '8 min read',
    category: 'Medication Safety',
    tags: ['Prescriptions', 'Medication Safety', 'Patient Education'],
    heroImage: {
      src: 'https://images.pexels.com/photos/3825456/pexels-photo-3825456.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Pharmacist reviewing prescription with patient',
      caption: 'Understanding your prescription is the first step to safe medication use',
    },
    content: [
      {
        type: 'paragraph',
        content: 'Walking out of a doctor&apos;s office with a prescription can sometimes feel overwhelming. The medical terminology, abbreviations, and instructions can be confusing. At STERA Pharmacy, we believe that understanding your medication is crucial for your health and safety.',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Decoding Your Prescription Label',
      },
      {
        type: 'paragraph',
        content: 'Every prescription label contains critical information designed to help you take your medication safely and effectively. Let&apos;s break down each component:',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Close-up of prescription medication bottles',
        caption: 'Prescription labels contain vital safety information',
      },
      {
        type: 'list',
        items: [
          'Patient Name - Always verify this matches your name to avoid medication errors',
          'Medication Name - Both generic and brand names may be listed',
          'Dosage - The strength of each dose (e.g., 500mg, 10mL)',
          'Directions - How often and when to take the medication',
          'Quantity - Total number of pills, capsules, or volume',
          'Refills - Number of times prescription can be refilled',
          'Prescriber - Your doctor&apos;s name and contact information',
          'Expiration Date - When medication is no longer safe to use',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Critical Safety Reminder',
        content: 'Never take medication prescribed for someone else, even if you have similar symptoms. Medications are prescribed based on your specific health condition, medical history, and other factors unique to you.',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Common Prescription Abbreviations',
      },
      {
        type: 'paragraph',
        content: 'Pharmacists and doctors use Latin abbreviations as shorthand. Here are the most common ones you&apos;ll encounter:',
      },
      {
        type: 'list',
        items: [
          'PO - By mouth (per os)',
          'QD - Once daily (quaque die)',
          'BID - Twice daily (bis in die)',
          'TID - Three times daily (ter in die)',
          'QID - Four times daily (quater in die)',
          'PRN - As needed (pro re nata)',
          'AC - Before meals (ante cibum)',
          'PC - After meals (post cibum)',
          'HS - At bedtime (hora somni)',
          'PV - Vaginally (per vaginum)',
        ],
      },
      {
        type: 'heading',
        level: 2,
        content: 'Taking Medications Correctly',
      },
      {
        type: 'paragraph',
        content: 'Proper medication administration is essential for effectiveness and safety. Here&apos;s what you need to know:',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/3683098/pexels-photo-3683098.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Woman taking medication with water',
        caption: 'Always take medications with a full glass of water unless directed otherwise',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Timing Matters',
        content: 'When a prescription says "three times daily," it doesn&apos;t mean with breakfast, lunch, and dinner. It means spaced evenly throughout the day—typically every 8 hours. Set reminders on your phone to help maintain consistency.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Food Interactions',
      },
      {
        type: 'paragraph',
        content: 'Some medications work better on an empty stomach, while others should be taken with food. Understanding these requirements improves absorption and reduces side effects:',
      },
      {
        type: 'list',
        items: [
          'Empty Stomach - 1 hour before or 2 hours after meals',
          'With Food - Take with a meal or snack to reduce stomach upset',
          'Avoid Certain Foods - Grapefruit, alcohol, dairy products may interact with medications',
          'Stay Hydrated - Always take medications with a full glass of water',
        ],
      },
      {
        type: 'quote',
        content: 'Medication adherence is one of the most important factors in treatment success. Understanding your prescription empowers you to take an active role in your healthcare.',
        author: 'Dr. Sarah Kimani, Chief Pharmacist at STERA Pharmacy',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Storage and Safety',
      },
      {
        type: 'paragraph',
        content: 'Proper storage extends medication shelf life and maintains effectiveness:',
      },
      {
        type: 'list',
        items: [
          'Store in a cool, dry place - Avoid bathrooms due to humidity',
          'Keep in original containers - Labels contain important information',
          'Childproof storage - Use locked cabinets if children are present',
          'Check expiration dates - Dispose of expired medications properly',
          'Refrigeration - Some medications require cold storage',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Medication Disposal',
        content: 'Never flush medications down the toilet unless specifically instructed. Bring unused or expired medications to STERA Pharmacy for safe, environmentally responsible disposal.',
      },
      {
        type: 'heading',
        level: 2,
        content: 'When to Contact Your Pharmacist',
      },
      {
        type: 'paragraph',
        content: 'Your pharmacist is a valuable resource. Don&apos;t hesitate to contact us if you:',
      },
      {
        type: 'list',
        items: [
          'Have questions about side effects or interactions',
          'Experience unexpected symptoms after starting medication',
          'Are unsure about dosing instructions',
          'Need advice about over-the-counter alternatives',
          'Want to know if generic substitutes are available',
          'Have concerns about medication costs',
        ],
      },
      {
        type: 'cta',
        text: 'Have questions about your prescription? Our licensed pharmacists are here to help.',
        buttonText: 'Contact Us on WhatsApp',
        href: 'https://wa.me/254XXXXXXXXX?text=Hello%20STERA%20Pharmacy!%20I%20have%20a%20question%20about%20my%20prescription',
      },
    ],
    relatedPosts: ['managing-chronic-conditions', 'boost-immune-system'],
  },

  {
    slug: 'boost-immune-system',
    title: 'Boost Your Immune System Naturally: Evidence-Based Strategies',
    excerpt: 'Discover scientifically proven methods to strengthen your immune system through nutrition, supplements, lifestyle, and preventive care.',
    author: {
      name: 'James Ochieng',
      role: 'Senior Clinical Pharmacist',
      image: '/attached_assets/stock_images/professional_pharmac_bd11814d.jpg',
      credentials: 'MPharm, Clinical Specialist',
    },
    publishedDate: '2025-10-20',
    readTime: '10 min read',
    category: 'Wellness',
    tags: ['Immune Health', 'Nutrition', 'Supplements', 'Preventive Care'],
    heroImage: {
      src: 'https://images.pexels.com/photos/1556691/pexels-photo-1556691.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Colorful fresh fruits and vegetables rich in vitamins',
      caption: 'A nutrient-rich diet is the foundation of a strong immune system',
    },
    content: [
      {
        type: 'paragraph',
        content: 'Your immune system is your body&apos;s defense mechanism against infections, diseases, and harmful pathogens. While we can&apos;t completely prevent illness, we can significantly strengthen our immune response through evidence-based lifestyle choices and nutritional strategies.',
      },
      {
        type: 'heading',
        level: 2,
        content: 'The Immune System: A Quick Overview',
      },
      {
        type: 'paragraph',
        content: 'Your immune system is a complex network of cells, tissues, and organs working together to protect your body. It includes white blood cells, antibodies, the lymphatic system, and specialized organs like the thymus and bone marrow. Supporting this intricate system requires a multi-faceted approach.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/3683041/pexels-photo-3683041.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Vitamin supplements and healthy foods',
        caption: 'Supplements can fill nutritional gaps in your diet',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Essential Nutrients for Immune Function',
      },
      {
        type: 'paragraph',
        content: 'Certain vitamins and minerals play critical roles in immune health. Deficiencies can impair immune function and increase susceptibility to infections:',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Vitamin D: The Sunshine Vitamin',
      },
      {
        type: 'paragraph',
        content: 'Vitamin D is crucial for immune cell function. Studies show that adequate vitamin D levels can reduce respiratory infection risk by up to 42%. In Kenya, despite abundant sunshine, many people have suboptimal levels due to indoor lifestyles and skin pigmentation.',
      },
      {
        type: 'list',
        items: [
          'Recommended daily intake: 1000-4000 IU for adults',
          'Sources: Sunlight (15-30 minutes daily), fatty fish, fortified milk, supplements',
          'Get tested: Ask for a 25-hydroxyvitamin D blood test',
          'Supplement wisely: Vitamin D3 (cholecalciferol) is more effective than D2',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Professional Recommendation',
        content: 'STERA Pharmacy stocks high-quality Vitamin D3 5000 IU supplements. Our pharmacists can help determine the right dosage based on your needs and sun exposure.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Vitamin C: The Classic Immune Booster',
      },
      {
        type: 'paragraph',
        content: 'Vitamin C supports various immune cell functions and acts as a powerful antioxidant. While it won&apos;t prevent colds, it can reduce their duration and severity.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Citrus fruits rich in Vitamin C',
        caption: 'Citrus fruits, peppers, and leafy greens are excellent Vitamin C sources',
      },
      {
        type: 'list',
        items: [
          'Daily requirement: 75mg for women, 90mg for men',
          'Best sources: Citrus fruits, bell peppers, strawberries, broccoli, kale',
          'Supplementation: 500-1000mg daily for immune support',
          'Note: Excess is excreted, so consistent intake is important',
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Zinc: The Immune Mineral',
      },
      {
        type: 'paragraph',
        content: 'Zinc is essential for immune cell development and communication. Even mild zinc deficiency can impair immune function.',
      },
      {
        type: 'list',
        items: [
          'Daily need: 8mg for women, 11mg for men',
          'Food sources: Oysters, beef, pumpkin seeds, lentils, chickpeas',
          'Supplements: Take with food to avoid nausea',
          'Warning: Don&apos;t exceed 40mg daily without medical supervision',
        ],
      },
      {
        type: 'heading',
        level: 2,
        content: 'Probiotics and Gut Health',
      },
      {
        type: 'paragraph',
        content: 'Approximately 70% of your immune system resides in your gut. A healthy gut microbiome is essential for strong immunity.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'The Gut-Immune Connection',
        content: 'Your gut contains trillions of beneficial bacteria that train your immune system, produce vitamins, and protect against harmful pathogens. Supporting gut health directly strengthens immunity.',
      },
      {
        type: 'list',
        items: [
          'Probiotic-rich foods: Yogurt, kefir, sauerkraut, kimchi, miso',
          'Prebiotic fiber: Onions, garlic, bananas, oats, apples',
          'Probiotic supplements: Look for multiple strains with at least 10 billion CFUs',
          'Recommended strain: Lactobacillus GG has strong immune research backing',
        ],
      },
      {
        type: 'heading',
        level: 2,
        content: 'Lifestyle Factors That Strengthen Immunity',
      },
      {
        type: 'paragraph',
        content: 'Beyond nutrition, several lifestyle habits profoundly impact immune function:',
      },
      {
        type: 'image',
        src: '/attached_assets/stock_images/woman_sleeping_peace_c626e566.jpg',
        alt: 'Woman sleeping peacefully',
        caption: 'Quality sleep is when your body performs critical immune system repairs',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Sleep: Your Immune System&apos;s Reset Button',
      },
      {
        type: 'paragraph',
        content: 'During sleep, your body produces cytokines—proteins that fight infection and inflammation. Chronic sleep deprivation suppresses immune function and increases infection risk.',
      },
      {
        type: 'list',
        items: [
          'Aim for 7-9 hours of quality sleep nightly',
          'Maintain consistent sleep schedule',
          'Create dark, cool sleeping environment',
          'Limit screen time 1-2 hours before bed',
          'Avoid caffeine after 2 PM',
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Exercise: Movement for Immunity',
      },
      {
        type: 'paragraph',
        content: 'Moderate exercise enhances immune surveillance and reduces inflammation. However, excessive intense exercise without adequate recovery can temporarily suppress immunity.',
      },
      {
        type: 'list',
        items: [
          'Sweet spot: 150 minutes moderate exercise weekly',
          'Best activities: Brisk walking, cycling, swimming, dancing',
          'Bonus: Outdoor exercise provides vitamin D',
          'Recovery: Allow rest days for immune system recovery',
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Stress Management',
      },
      {
        type: 'paragraph',
        content: 'Chronic stress elevates cortisol, which suppresses immune function. Managing stress is not optional—it&apos;s essential for health.',
      },
      {
        type: 'list',
        items: [
          'Meditation: 10-20 minutes daily reduces stress hormones',
          'Deep breathing: Activates relaxation response',
          'Social connections: Strong relationships boost immunity',
          'Professional help: Don&apos;t hesitate to seek counseling',
        ],
      },
      {
        type: 'quote',
        content: 'A strong immune system isn&apos;t built overnight. It&apos;s the cumulative result of daily choices—nutrition, sleep, exercise, and stress management. Consistency is key.',
        author: 'James Ochieng, Senior Clinical Pharmacist',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Practical Immune-Boosting Daily Routine',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Morning: Take vitamin D supplement, eat protein-rich breakfast',
          'Midday: Get 15-30 minutes of sunlight, stay hydrated',
          'Afternoon: Include colorful vegetables in lunch, take brief walk',
          'Evening: Eat probiotic-rich foods, wind down with relaxation',
          'Night: Maintain consistent bedtime, ensure 7-9 hours sleep',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'When to Seek Medical Advice',
        content: 'If you experience frequent infections, prolonged illness recovery, or unexplained fatigue, consult a healthcare provider. These may indicate underlying immune deficiency requiring medical evaluation.',
      },
      {
        type: 'cta',
        text: 'Need personalized advice on immune-supporting supplements? Visit STERA Pharmacy or chat with our pharmacists.',
        buttonText: 'Get Expert Guidance',
        href: '/contact',
      },
    ],
    relatedPosts: ['understanding-prescriptions', 'managing-chronic-conditions'],
  },

  {
    slug: 'managing-chronic-conditions',
    title: 'Managing Chronic Conditions: Your Complete Medication Guide',
    excerpt: 'Expert strategies for effectively managing diabetes, hypertension, and other chronic health conditions through medication adherence and lifestyle modifications.',
    author: {
      name: 'Grace Wanjiru',
      role: 'Community Pharmacist',
      image: '/attached_assets/stock_images/team_of_pharmacists__c69dec36.jpg',
      credentials: 'BPharm, RPh',
    },
    publishedDate: '2025-10-25',
    readTime: '12 min read',
    category: 'Chronic Disease Management',
    tags: ['Diabetes', 'Hypertension', 'Medication Adherence', 'Lifestyle'],
    heroImage: {
      src: 'https://images.pexels.com/photos/5699456/pexels-photo-5699456.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Healthcare provider discussing medication with patient',
      caption: 'Effective chronic disease management requires partnership between patient and healthcare team',
    },
    content: [
      {
        type: 'paragraph',
        content: 'Living with a chronic condition like diabetes, hypertension, or heart disease requires ongoing management. While the diagnosis may feel overwhelming, the right medication regimen combined with lifestyle modifications can help you live a full, healthy life. At STERA Pharmacy, we&apos;re committed to supporting you every step of the way.',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Understanding Chronic Disease Management',
      },
      {
        type: 'paragraph',
        content: 'Chronic conditions are long-term health issues that require continuous medical attention and often limit daily activities. The good news? With proper management, you can control symptoms, prevent complications, and maintain quality of life.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'What Makes a Condition &quot;Chronic&quot;?',
        content: 'A chronic condition typically lasts one year or more, requires ongoing medical attention, and may limit activities of daily living. Common examples include diabetes, hypertension, asthma, arthritis, and heart disease.',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Medication Adherence: The Foundation of Control',
      },
      {
        type: 'paragraph',
        content: 'Taking medications as prescribed is the single most important factor in managing chronic conditions. Yet, studies show that 50% of patients don&apos;t take their medications correctly. Let&apos;s change that.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Organized medication pill organizer',
        caption: 'Pill organizers help you track daily medications and prevent missed doses',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Common Barriers to Medication Adherence',
      },
      {
        type: 'list',
        items: [
          'Cost concerns - Generic alternatives may be available',
          'Forgetting doses - Set phone alarms or use pill organizers',
          'Complex regimens - Ask pharmacist to simplify schedule',
          'Side effects - Report to doctor for possible alternatives',
          'Feeling better - Chronic conditions require continuous treatment',
          'Not understanding importance - Educate yourself about your condition',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'STERA Pharmacy Medication Synchronization',
        content: 'We offer prescription synchronization services—all your monthly medications ready on the same day, reducing pharmacy visits and improving adherence.',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Managing Diabetes: Beyond Blood Sugar',
      },
      {
        type: 'paragraph',
        content: 'Diabetes management involves more than taking medication. It&apos;s a comprehensive approach to keeping blood sugar levels stable and preventing complications.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/5853019/pexels-photo-5853019.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Blood glucose monitoring device',
        caption: 'Regular blood sugar monitoring is essential for diabetes management',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Daily Diabetes Management Checklist',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Test blood sugar as prescribed (fasting, before meals, bedtime)',
          'Take medications at the same time daily',
          'Eat balanced meals with controlled carbohydrates',
          'Exercise 30 minutes most days of the week',
          'Check feet daily for cuts, blisters, or changes',
          'Stay hydrated with water, not sugary drinks',
          'Keep glucose tablets or hard candy for low blood sugar',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Recognizing Hypoglycemia (Low Blood Sugar)',
        content: 'Symptoms include shakiness, sweating, confusion, dizziness, and hunger. Treat immediately with 15g fast-acting carbs (juice, glucose tablets). Retest in 15 minutes. If severe or unconscious, seek emergency care.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Common Diabetes Medications',
      },
      {
        type: 'paragraph',
        content: 'Different medications work in different ways. Understanding how your medications work helps you use them effectively:',
      },
      {
        type: 'list',
        items: [
          'Metformin - Reduces glucose production in liver, improves insulin sensitivity',
          'Insulin - Replaces or supplements natural insulin production',
          'Sulfonylureas - Stimulate pancreas to produce more insulin',
          'DPP-4 inhibitors - Help body produce insulin when blood sugar is high',
          'SGLT2 inhibitors - Help kidneys remove glucose through urine',
          'GLP-1 agonists - Slow digestion, reduce appetite, increase insulin',
        ],
      },
      {
        type: 'heading',
        level: 2,
        content: 'Hypertension Management: The Silent Killer',
      },
      {
        type: 'paragraph',
        content: 'High blood pressure often has no symptoms, earning it the name &quot;silent killer.&quot; Uncontrolled hypertension damages arteries, heart, kidneys, and brain. The solution? Consistent medication and lifestyle changes.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/5853019/pexels-photo-5853019.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Blood pressure monitoring at home',
        caption: 'Home blood pressure monitoring provides valuable data for your healthcare team',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Target Blood Pressure Goals',
      },
      {
        type: 'paragraph',
        content: 'Most adults should aim for blood pressure below 130/80 mmHg. Your doctor may set different targets based on age and other health conditions.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Blood Pressure Medication Classes',
      },
      {
        type: 'list',
        items: [
          'ACE Inhibitors (ends in -pril) - Relax blood vessels, protect kidneys',
          'ARBs (ends in -sartan) - Similar to ACE inhibitors, fewer side effects',
          'Calcium Channel Blockers - Relax heart and blood vessel muscles',
          'Beta Blockers - Slow heart rate, reduce force of contractions',
          'Diuretics - Remove excess fluid, reducing blood volume',
          'Combination pills - Multiple medications in one tablet',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Lifestyle Changes for Blood Pressure',
        content: 'Reduce sodium to <2,300mg daily, maintain healthy weight, exercise regularly, limit alcohol, manage stress, and quit smoking. These changes can reduce blood pressure as effectively as one medication.',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Monitoring and Record Keeping',
      },
      {
        type: 'paragraph',
        content: 'Tracking your health metrics provides valuable information for your healthcare team and helps you see patterns:',
      },
      {
        type: 'list',
        items: [
          'Blood sugar log (for diabetes) - Record readings, meals, exercise, medications',
          'Blood pressure diary - Morning and evening readings, with date and time',
          'Medication list - Names, doses, frequency, prescribing doctor',
          'Symptom journal - New or worsening symptoms, side effects',
          'Doctor appointments - Keep record of visits, test results, advice',
        ],
      },
      {
        type: 'quote',
        content: 'Managing a chronic condition is a marathon, not a sprint. Small, consistent actions every day add up to significant health improvements over time. You&apos;re not alone in this journey.',
        author: 'Grace Wanjiru, Community Pharmacist',
      },
      {
        type: 'heading',
        level: 2,
        content: 'When to Contact Your Healthcare Team',
      },
      {
        type: 'paragraph',
        content: 'Don&apos;t wait for your next scheduled appointment if you experience:',
      },
      {
        type: 'list',
        items: [
          'Blood sugar consistently above 300 mg/dL or below 70 mg/dL',
          'Blood pressure above 180/120 mmHg',
          'New or worsening symptoms',
          'Medication side effects affecting quality of life',
          'Inability to afford medications (ask about generic alternatives)',
          'Questions about diet, exercise, or lifestyle modifications',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'STERA Pharmacy Chronic Care Services',
        content: 'We offer medication therapy management, blood pressure screening, glucose testing, medication synchronization, and personalized counseling for chronic disease management.',
      },
      {
        type: 'heading',
        level: 2,
        content: 'The Power of Community Support',
      },
      {
        type: 'paragraph',
        content: 'Living with a chronic condition can feel isolating. Connecting with others facing similar challenges provides emotional support, practical tips, and motivation to stay on track.',
      },
      {
        type: 'list',
        items: [
          'Join support groups - Online or in-person communities',
          'Involve family - Educate them about your condition',
          'Partner with your pharmacist - We&apos;re here to help',
          'Celebrate small wins - Every good reading is progress',
          'Be patient with yourself - Management improves with practice',
        ],
      },
      {
        type: 'cta',
        text: 'Need help managing your chronic condition? Visit STERA Pharmacy for personalized medication counseling and support.',
        buttonText: 'Schedule Consultation',
        href: '/contact',
      },
    ],
    relatedPosts: ['understanding-prescriptions', 'boost-immune-system'],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts;
}

export function getRelatedPosts(currentSlug: string, limit: number = 2): BlogPost[] {
  const currentPost = getBlogPostBySlug(currentSlug);
  if (!currentPost || !currentPost.relatedPosts) return [];
  
  return currentPost.relatedPosts
    .map(slug => getBlogPostBySlug(slug))
    .filter((post): post is BlogPost => post !== undefined)
    .slice(0, limit);
}
