export const posts = [
  {
    "title": "Before You Build a Custom Business App: A Practical Checklist",
    "slug": "before-you-build-a-custom-business-app",
    "publishedAt": "2026-12-30",
    "date": "December 30, 2026",
    "category": "Business Software",
    "excerpt": "Decide whether custom software is worth building, define the smallest useful release, and test it against a real business workflow before committing to more features.",
    "readTime": "4 min read",
    "image": "/images/blog/custom-app-planning-editorial.jpg",
    "socialImage": "/images/blog/custom-app-planning-editorial.jpg",
    "imageAlt": "An open notebook with a workflow sketch, a crimson checkmark note and a laptop calendar",
    "imageCaption": "Original conceptual illustration of software planning.",
    "hideImageCaption": true,
    "takeaways": ["Observe the real workflow and find its bottleneck.", "Compare existing tools before choosing custom development.", "Define one complete first release with clear acceptance criteria.", "Set access rules, failure handling and recovery from the start.", "Measure a baseline, test with users and compare results."],
    "content": [
      {
        "heading": "1. Start with the work, not the app",
        "body": "A business wants a booking app. Today, requests arrive through phone calls and messages, then someone checks a spreadsheet and confirms a time. The owner imagines an app with accounts, loyalty points, payments and dashboards. But what actually causes the delays? If two people can reserve the same time, the first problem is a shared, reliable schedule.\n\nBefore commissioning software, watch a few people complete the existing task from beginning to end. Write down where information is entered twice, decisions wait, or errors happen.\n\nThe <a href=\"https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works\">GOV.UK discovery guide</a> is a useful reference for identifying needs and constraints before committing to a solution."
      },
      {
        "heading": "2. Decide what does not need to be built",
        "body": "Compare three options: improving the current process, configuring an existing tool, or commissioning custom software. A shared calendar might solve simple scheduling. An existing inventory tool might be sufficient for ordinary stock tracking.\n\nCustom development is worth exploring when the workflow is distinctive, necessary integrations are unavailable, or an existing tool cannot meet important requirements. Compare the cost of operating and supporting each option, not just its initial price. Also ask whether you can export your records if you change providers."
      },
      {
        "heading": "3. Describe one complete first release",
        "body": "A first release is useful when it completes a real job, not merely when it shows beautiful screens. In the booking example, a customer requests a slot, a staff member confirms or rejects it, the schedule reflects the decision, and the customer sees the result.\n\nDecide what should happen if another customer requests the same slot, an employee makes a mistake, or a connection fails. Everything else can wait unless it is needed to complete this journey. Write the workflow as a short acceptance test that a non-technical team member could run."
      },
      {
        "heading": "4. Protect access and plan for recovery",
        "body": "Before development starts, identify who may view, create, change or approve each type of record. A customer should not be able to change another customer’s booking by guessing its identifier. Staff should have only the access their work requires.\n\nThe <a href=\"https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html\">OWASP Authorization Cheat Sheet</a> recommends checking access on every request and refusing access unless it has been explicitly permitted. Decide how backups will be restored, who will handle failures, and which information you can avoid collecting altogether. Security and recovery belong in the first release."
      },
      {
        "heading": "5. Set a measurable finish line",
        "body": "Collect a baseline before introducing the software. How long does a booking take to confirm? How often do staff have to correct conflicting reservations? Set a realistic target, then run a small pilot with actual staff and customers.\n\nFor example, reducing a typical confirmation from ten minutes to five is a proposed target, not an outcome until measured. The <a href=\"https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service\">GOV.UK performance metrics guide</a> explains how to choose measures that relate to a service’s goals. Treat continued use and staff feedback as evidence too."
      },
      {
        "heading": "Your five-line project brief",
        "body": "Before you approach a developer, write down: (1) the repeated task that needs improvement; (2) the people responsible for each step; (3) the minimum complete workflow; (4) how access, failures and records will be handled; and (5) the baseline and target you will measure. A small brief like this can lead to a better conversation than a long list of features.\n\nIf you are unsure whether your business needs an existing tool or a custom build, <a href=\"/contact/\">tell Naqsh Digital Studio about the workflow</a>. We can discuss the problem before deciding on the software."
      }
    ]
  },
  {
    title: 'Why Every Student Developer Needs a Portfolio Website',
    slug: 'why-every-student-developer-needs-a-portfolio',
    publishedAt: '2026-05-14',
    date: 'May 14, 2026',
    category: 'Student Developers',
    excerpt:
      'A short guide on how a simple personal website can help students show skills, projects, and credibility.',
    readTime: '5 min read',
    image: '/images/blog/student-portfolio.svg',
    imageAlt: 'Dark cinematic desk with a laptop showing code and web portfolio planning icons',
    content: [
      {
        heading: 'A portfolio turns practice into proof',
        body:
          'Many student developers learn by building small projects, solving class assignments, and experimenting late at night. The problem is that most of this work stays invisible. A portfolio website gives your work a clear home and turns practice into proof that other people can quickly understand.',
      },
      {
        heading: 'Your website explains more than a CV',
        body:
          'A CV can list skills, but a portfolio can show how you think. You can explain what you built, which tools you used, what problem the project solves, and what you learned. This helps teachers, employers, clients, and collaborators understand your level more honestly.',
      },
      {
        heading: 'Start simple and improve over time',
        body:
          'A strong student portfolio does not need to be complicated. Start with your name, a short introduction, three projects, contact links, and a clean design. As your skills grow, your website can grow with you.',
      },
      {
        heading: 'Credibility is built before opportunity arrives',
        body:
          'When someone hears about you, they should be able to find a polished digital presence. A portfolio website helps you look prepared before an internship, freelance project, scholarship, or collaboration appears.',
      },
    ],
  },
  {
    title: 'Static Website vs WordPress: Which One Should You Choose?',
    slug: 'static-website-vs-wordpress-which-one-should-you-choose',
    publishedAt: '2026-05-14',
    date: 'May 14, 2026',
    category: 'Web Strategy',
    excerpt:
      'A practical comparison for small businesses deciding between fast static websites and content-managed WordPress sites.',
    readTime: '6 min read',
    image: '/images/blog/static-vs-wordpress.svg',
    imageAlt: 'Static website and WordPress comparison with modern browser windows',
    content: [
      {
        heading: 'The right choice depends on how often content changes',
        body:
          'Static websites are excellent for landing pages, portfolios, studio websites, and business sites where content changes occasionally. WordPress is useful when a team needs to publish frequently, manage many authors, or edit pages without touching code.',
      },
      {
        heading: 'Static websites are fast and secure by default',
        body:
          'Because static sites do not need a database or server-side login, they are usually faster to load and easier to host. They also have a smaller attack surface, which is important for businesses that need reliability without constant maintenance.',
      },
      {
        heading: 'WordPress gives non-technical teams more control',
        body:
          'WordPress is still a strong option when content editing is the main workflow. It can be the right choice for magazines, large blogs, and teams that need plugins, roles, and admin dashboards.',
      },
      {
        heading: 'Choose based on business workflow, not hype',
        body:
          'If you need speed, simplicity, and a premium presentation, static may be enough. If you need frequent publishing and a full admin experience, WordPress may fit better. The best website is the one your team can actually maintain.',
      },
    ],
  },
  {
    title: 'What Makes a Business Website Feel Professional?',
    slug: 'what-makes-a-business-website-feel-professional',
    publishedAt: '2026-05-14',
    date: 'May 14, 2026',
    category: 'Business Websites',
    excerpt:
      'Professional websites are not only about visuals. They combine clarity, speed, trust, mobile experience, and focused content.',
    readTime: '5 min read',
    image: '/images/blog/professional-business-website.svg',
    imageAlt: 'Premium business website mockup on a laptop with trust and responsive design markers',
    content: [
      {
        heading: 'Clarity beats decoration',
        body:
          'A professional business website quickly answers three questions: who you are, what you offer, and how someone can contact you. Beautiful visuals matter, but they must support clarity instead of hiding the message.',
      },
      {
        heading: 'Mobile experience shapes first impressions',
        body:
          'Many visitors will open your site on a phone first. Buttons should be easy to tap, text should be readable, and sections should flow naturally. A website that feels cramped on mobile immediately loses trust.',
      },
      {
        heading: 'Trust is built through details',
        body:
          'Consistent spacing, clean typography, fast loading, strong contrast, working links, and honest project descriptions all send a message. These details show that the business cares about quality.',
      },
      {
        heading: 'Professional does not mean complicated',
        body:
          'The best business websites often feel simple, but that simplicity is carefully designed. Every section should have a purpose, and every interaction should make the visitor more confident.',
      },
    ],
  },
]
