import type { Guide } from "./guides";

/**
 * "Lessons from artists": what working artists did to earn, taken from their own words or press interviews and
 * checked in December 2026. `artist` holds only what the linked sources say; the steps are our advice.
 */
export const LESSON_GUIDES: Guide[] = [
  {
    slug: "artists-first-sale",
    title: "How Artists Made Their First Sale",
    summary: "A flyer, a street corner, a weekend market and one free wall. Four real beginnings, and a seven-day plan to make yours.",
    topic: "Artist lessons",
    minutes: 4,
    short: ["Nobody waited to be discovered. They asked.", "First prices were small, and that was fine.", "Pick one of the four ways and try it for seven days."],
    sections: [
      {
        heading: "Put up a paper",
        artist: {
          name: "Molly Crabapple",
          who: "Artist and writer, New York",
          did: "She got her first commissions by hanging flyers in corner shops, offering to draw people's pets for $20 each. Later she drew at parties, painted murals and illustrated books.",
          learn: "One clear offer, one price, in a place where people already stand and wait.",
          source: "The Hindu, 2016",
          href: "https://www.thehindu.com/books/books-authors/You-don%E2%80%99t-trust-authority-just-because-it-wears-a-suit-Molly-Crabapple/article16969888.ece",
        },
        steps: ["Print your best drawing with one line under it and your WhatsApp number.", "Ask five shops if you may put it up: a tea stall, a pet shop, a chemist, a photo studio, a stationery shop.", "Go back after a week, thank them, and change the picture."],
        scripts: [{ label: "Words for your paper", text: "I DRAW YOUR PET\nIn pencil, from your photo · A5 size\n₹[price] · ready in [5] days\nWhatsApp [your name]: [number]" }],
      },
      {
        heading: "Draw where people can watch",
        artist: {
          name: "Shashikant Dhotre",
          who: "Coloured-pencil artist from a mason's family in Solapur, Maharashtra",
          did: "When money ran out and he left art school, he drew portraits of people in a nearby town for ₹50 or ₹100. Some who saw him work took him home to draw their whole family. Years later his drawings hung in Jehangir Art Gallery, Mumbai.",
          learn: "People trust what they see being made. A small job in public can lead to a bigger one.",
          source: "Mid-day, 2017",
          href: "https://www.mid-day.com/sunday-mid-day/article/shashikant-dhotre-stunning-lifelike-portraits-belie-life-he-led-in-a-solapur-village-18830164",
        },
        steps: ["Choose a place with people and shade: a park gate, a mela, a college event, a café. Ask permission first.", "Take paper, pencils, a board, two stools and three finished portraits.", "Offer a 15-minute sketch at one small price. Put the price where everyone can read it.", "Give each person a card that says you also do full portraits."],
      },
      {
        heading: "Test a few things at a market",
        artist: {
          name: "Alicia Souza",
          who: "Illustrator with her own brand, Bengaluru",
          did: "With a friend's help she made a few products for a flea market. They sold out, and people wrote to her for months afterwards. She began at a local print shop, in small numbers, and kept the stock in boxes under her bed.",
          learn: "Test with a few pieces. Let the orders tell you when to grow.",
          source: "Ask Alicia Anything, her own page",
          href: "https://www.alsoalso.in/aaaold",
        },
        steps: ["Choose two of your drawings that people already like.", "Print ten cards or stickers of each at the nearest good print shop.", "Sell them at one stall or to friends. Write down which one goes first.", "Print more of that one only."],
      },
      {
        heading: "Make one big example",
        artist: {
          name: "Nandini Ghodele",
          who: "Mural artist, Chhatrapati Sambhajinagar",
          did: "At the start of 2022 she got permission to paint a wall at a railway station and paid for it herself. In 2023 she had five minutes with the city's commissioner. She brought a short presentation, and won a Warli wall of 3,200 square feet for the G20 summit.",
          learn: "Nobody hires you for work they can't picture. One real example speaks for you.",
          source: "The Indian Express, 2024",
          href: "https://indianexpress.com/article/cities/pune/young-edge-artreprenur-9330226/",
        },
        steps: ["Choose the kind of work you want to be paid for.", "Make one example at your own cost, but small enough that you can afford it.", "Take a before picture and an after picture.", "Show it on five slides: who you are, the example, your idea for them, the price, the date."],
        tip: "This is the one good reason to work without pay: you choose it, you control it, and it's one time only.",
      },
      {
        heading: "Your seven days",
        body: ["One small thing a day. Your ticks are saved on this device."],
        tool: "week",
      },
    ],
    practice: [
      { label: "Practise 10-minute portraits", href: "/practice" },
      { label: "Next: raising your price", href: "/learn/artists-raise-prices" },
    ],
    sources: [{ label: "More about Shashikant Dhotre's early years", href: "https://johnyml.blogspot.com/2016/05/an-artist-who-draws-web-of-life-in.html" }],
  },
  {
    slug: "artists-raise-prices",
    title: "How Artists Raised Their Prices",
    summary: "From ₹100 to ₹25,000 for the same size of paper, and how to know when your own price should go up.",
    topic: "Artist lessons",
    minutes: 3,
    short: ["Start low if you must, but don't stay there.", "Ask another artist before you name a big price.", "If everyone says yes at once, you're too cheap."],
    sections: [
      {
        heading: "The first price isn't your price for ever",
        artist: {
          name: "Abhishek Salvi",
          who: "Portrait artist, Vadodara",
          did: "He charged ₹100 for his first commission. In 2022 he said he took ₹25,000 to ₹30,000 for a pencil portrait of the same A4 size. In between came years of practice and steady posting online.",
          learn: "The paper stayed the same size. His skill and his name grew, so the price did too.",
          source: "Global Indian, 2022",
          href: "https://www.globalindian.com/youth/abhishek-salvi-the-college-dropout-who-impressed-the-money-heist-team-and-the-world-with-his-artwork/",
        },
        body: ["Most artists won't reach that figure, and you don't need to. A simple ladder is enough. This one starts at ₹800 and goes up about 25% at each step:"],
        table: {
          head: ["After", "Your A4 price"],
          rows: [
            ["Start", "₹800"],
            ["5 happy clients", "₹1,000"],
            ["15 happy clients", "₹1,250"],
            ["25 happy clients", "₹1,550"],
            ["40 happy clients", "₹1,950"],
          ],
        },
      },
      {
        heading: "Ask a friend before you name it",
        artist: {
          name: "Shashikant Dhotre",
          who: "Coloured-pencil artist, Solapur",
          did: "When a drawing of his was first chosen for a gallery, he wanted to ask ₹2,000. A friend insisted on ₹18,000. He was sure it wouldn't sell. It did, and the buyer later bought all his drawings.",
          learn: "We're bad judges of our own work. Fear sets the price too low.",
          source: "Mid-day, 2017",
          href: "https://www.mid-day.com/sunday-mid-day/article/shashikant-dhotre-stunning-lifelike-portraits-belie-life-he-led-in-a-solapur-village-18830164",
        },
        steps: ["Write down the price you would ask.", "Show the work to two artists who sell. Don't tell them your number.", "Ask: “What would you charge for this?”", "Use the middle number, not the lowest."],
      },
      {
        heading: "Take a low job only for a reason",
        artist: {
          name: "Alicia Souza",
          who: "Illustrator, Bengaluru",
          did: "Early on she drew a whole book for about ₹6,000. She says it was very little money, but the client was kind, it helped her stand on her feet, and it gave her something for her portfolio. She also says you must charge more as you grow, or it can't last.",
          learn: "A low price is a step, not a home.",
          source: "Unpacking worth, her own page",
          href: "https://www.alsoalso.in/aaaold/unpacking-worth-4m4rr",
        },
        bullets: ["Say yes to a low price only if you get two of these: a kind client, a strong portfolio piece, a skill you want to learn", "Say no if they're rich, rude, or promise “more work later”", "Write “first-order price” on the bill, so the next one can be higher"],
      },
      {
        heading: "Listen to how they answer",
        artist: {
          name: "Jessica Hische",
          who: "Lettering artist, USA",
          did: "She wrote a well-known article on pricing. If a client accepts at once and happily, she says, the price was probably too low. If they bargain a little, it was about right.",
          learn: "The answer to your price is free market research.",
          source: "The Dark Art of Pricing, her own site",
          href: "https://jessicahische.is/thinkingthoughtsaboutpricing",
        },
        table: {
          head: ["What people say", "What to do"],
          rows: [
            ["“Yes!” at once, five times in a row", "Raise your price by 15 to 25%"],
            ["They ask for a little less, then agree", "Keep it. It's about right"],
            ["“That's too much”, nearly every time", "Show better proof, or offer a smaller size"],
            ["No answer at all", "Check your reply: was the price clear and friendly?"],
          ],
        },
        tip: "She also asks for part of the fee if a client stops halfway. Point 5 of our commission agreement does the same for you.",
      },
    ],
    practice: [
      { label: "Work out your price", href: "/learn/art-pricing" },
      { label: "Next: small work, sold often", href: "/learn/artists-small-work" },
    ],
  },
  {
    slug: "artists-small-work",
    title: "Small Work, Sold Often",
    summary: "Three painters who sold small pictures, what surprised them, and how to hold your own one-evening show.",
    topic: "Artist lessons",
    minutes: 4,
    short: ["Small pieces are quick to make and easy to buy.", "Same size, same price, every week.", "Making many also makes you better."],
    sections: [
      {
        heading: "A hundred paintings, one evening",
        artist: {
          name: "Duane Keiser",
          who: "Painter, Virginia, USA",
          did: "He had oil sketches the size of a postcard and didn't know how to sell them. So he hung one hundred in his studio, asked $100 for each, and invited family and friends. Most of them sold. In 2004 he began to paint one a day and show it online, and buyers came from many countries.",
          learn: "A small price lets people who love your work buy their first real painting.",
          source: "HuffPost interview",
          href: "https://www.huffpost.com/entry/duane-keiser-a-painting-a_b_2776043",
        },
        steps: ["Make 20 small works, all the same size, such as 5 × 7 inches.", "Put one price on all of them.", "Invite 30 people to your home, a café or a friend's shop for two hours. Serve tea.", "Stick a red dot on each one that sells. It makes others decide."],
        scripts: [{ label: "Invitation", text: "Hi [name], I've made 20 small paintings, and I'm showing them at [place] on [day], from [5 to 7]. Each one is ₹[500]. Come for tea, even if you don't buy. It would mean a lot to see you." }],
      },
      {
        heading: "Small and often beats big and rare",
        artist: {
          name: "Carol Marine",
          who: "Painter and teacher, USA",
          did: "She spent years on large paintings that failed. In 2006 she began to paint small ones, often, and to sell them online. After about a year she was earning more than she ever had in galleries. She also says you shouldn't rely on only one place to sell.",
          learn: "If a small one goes wrong, you've lost an evening, not a month. And you use today's lesson tomorrow.",
          source: "Draw Paint Academy interview",
          href: "https://drawpaintacademy.com/artist-spotlight-carol-marine-daily-paint-works/",
        },
        steps: ["Choose one simple subject for a week: fruit, cups, birds, doorways, faces.", "Finish one small piece at each sitting. Stop after 90 minutes.", "Post it the same day with its size and price.", "On Sunday, look at all of them together. Repeat what worked."],
      },
      {
        heading: "Watch what people pick up",
        artist: {
          name: "Kate of Flyover State Creative",
          who: "Painter, Minnesota, USA",
          did: "For her first art fair she made small new originals at $10 to $25. Nobody bought them. At the same price, people chose prints of her larger paintings. Her bird paintings sold, and the boat she expected to sell didn't.",
          learn: "You can't guess what sells. Bring a mix, and count.",
          source: "Her own blog, 2025",
          href: "https://flyoverstatecreative.com/my-first-art-festival-sales-and-creative-takeaways",
        },
        steps: ["Bring three kinds: a few originals, prints of your best large pieces, and cards.", "Put a price on every item.", "Make a mark in a notebook each time someone picks something up, and another when they buy.", "Next time, bring more of the top two."],
      },
      {
        heading: "What it could bring in",
        body: ["An example for 20 small works at ₹500 each. Change the numbers to yours."],
        table: {
          head: ["", "Half sold", "All sold"],
          rows: [
            ["Sales", "₹5,000", "₹10,000"],
            ["Paper and paint for 20", "− ₹800", "− ₹800"],
            ["Sleeves, tea and printing", "− ₹700", "− ₹700"],
            ["Left for you", "₹3,500", "₹8,500"],
            ["For each hour, if they took 30 hours", "₹117", "₹283"],
          ],
        },
        tip: "Half sold isn't a failure. The other ten go online on Monday, and thirty people have now seen your work.",
      },
    ],
    practice: [
      { label: "Pictures with simple, clear light", href: "/library?q=painterly-light" },
      { label: "Next: teach your first class", href: "/learn/artists-teach" },
    ],
  },
  {
    slug: "artists-teach",
    title: "Teach Your First Class",
    summary: "Three artists who teach, and a two-hour class you can run next Sunday: plan, cost and invitation included.",
    topic: "Artist lessons",
    minutes: 4,
    short: ["Beginners want a nice time and something to take home.", "Six people are enough.", "Take the fee before the day."],
    sections: [
      {
        heading: "Teach people who have never painted",
        artist: {
          name: "Sakshi Khullar",
          who: "Artist with a studio in Jammu",
          did: "Orders slowed after she opened her studio in 2020, and the rent was due. She started workshops with five people. About nine in ten had never learned art. Within two months she had a waiting list of 80, and the classes brought orders for paintings too.",
          learn: "Most people don't want an art course. They want to finish one picture and enjoy it.",
          source: "YourStory, 2021",
          href: "https://yourstory.com/herstory/2021/07/why-this-jammu-based-woman-quit-her-job-and-become-artpreneur",
        },
        steps: ["Choose one picture a beginner can finish in 90 minutes, such as a moon over hills.", "Paint it three times yourself and write down the steps.", "Teach two friends for free first. See where they get stuck."],
      },
      {
        heading: "You learned by watching. So can they",
        artist: {
          name: "Dulari Devi",
          who: "Madhubani painter from Ranti, Bihar. Padma Shri, 2021",
          did: "She washed dishes in the home of the painter Mahasundari Devi and learned by watching. Her first painting on canvas sold for ₹5. She went on to paint for government buildings, make a book about her life, and teach Madhubani to children.",
          learn: "You don't need a degree to begin or to teach. You need to be able to show your hands at work.",
          source: "Rooftop, 2026",
          href: "https://rooftopapp.com/blogs/sitting-with-dulari-devi-a-padma-shri-artist-opens-the-living-memory-of-madhubani-painting",
        },
        steps: ["Show first, talk second. Draw one step while they watch, then let them do it.", "Say only one thing at a time.", "Praise one exact thing in each person's work: “This line is steady.”"],
      },
      {
        heading: "A two-hour class, minute by minute",
        table: {
          head: ["Time", "What you do"],
          rows: [
            ["0:00", "Welcome. Show the finished picture and pass it round"],
            ["0:10", "Draw the big shapes together, one line at a time"],
            ["0:30", "First colours. Walk round and help"],
            ["1:00", "Tea, ten minutes. The paint dries"],
            ["1:10", "Dark parts and details"],
            ["1:40", "Everyone signs their picture"],
            ["1:45", "One group photo. Tell them the date of the next class"],
          ],
        },
        tip: "Let everyone take the picture home. They'll show it to ten people.",
      },
      {
        heading: "What it costs and what you keep",
        body: ["An example with six people at ₹600 each, in a borrowed room:"],
        table: {
          head: ["", "Amount"],
          rows: [
            ["6 people × ₹600", "₹3,600"],
            ["Paper, paint and brushes", "− ₹720"],
            ["Room and tea", "− ₹680"],
            ["Left for you", "₹2,200"],
            ["For each hour, with 5 hours in all", "₹440"],
          ],
        },
        scripts: [
          { label: "Class invitation", text: "Paint your first picture this Sunday!\n[Moon over the hills], in poster colours. No experience needed.\n[Sunday, date], [4 to 6 pm], [place]\n₹[600], with all materials and tea. Take your picture home.\nOnly [6] places. To book, send ₹[600] by UPI to [your UPI ID] and message me your name." },
          { label: "Message the next day", text: "Thank you for painting with me yesterday! Here's our photo. The next class is [picture] on [date]. Would you like me to keep a place for you? You're welcome to bring a friend." },
        ],
      },
    ],
    practice: [
      { label: "Something simple to teach: a head in ten lines", href: "/learn/head-proportions" },
      { label: "Next: keep your name and your buyers", href: "/learn/artists-own-name" },
    ],
  },
  {
    slug: "artists-own-name",
    title: "Keep Your Name and Your Buyers",
    summary: "What Madhubani painters and Raja Ravi Varma teach about middlemen, signatures, prints and contests.",
    topic: "Artist lessons",
    minutes: 4,
    short: ["Sign every piece.", "Know what the final buyer pays.", "Keep your own list of people who bought from you."],
    sections: [
      {
        heading: "Sign it, and be findable",
        artist: {
          name: "Rupa Jha",
          who: "Madhubani painter, Jitwarpur, Bihar",
          did: "A Delhi showroom chose her painting on a silk sari for ₹50,000, then refused it when they saw her name in the corner. Shops, she says, are afraid that buyers will go straight to the artist.",
          learn: "Your name is worth money. That's why someone wanted it removed.",
          source: "Village Square, 2018",
          href: "https://www.villagesquare.in/madhubani-painters-want-better-deal-for-their-work/",
        },
        steps: ["Sign the front. On the back write your name, city, phone number, title and date.", "Put a card inside every parcel.", "If a shop asks for work without a name, charge more for it, or say no."],
      },
      {
        heading: "Count the days, not only the price",
        artist: {
          name: "Painters of Jitwarpur",
          who: "A village near Madhubani where most families live from art",
          did: "In 2020, one painter said a picture that takes seven to ten days brought her ₹2,000 to ₹2,500 from a middleman, less than a labourer's ₹500 a day. Others said they got about half of the final price. In February 2026 work began there on Bihar's first craft village, with stalls for direct sales.",
          learn: "₹2,500 sounds fair until you divide it by ten days.",
          source: "NewsClick, 2020",
          href: "https://www.newsclick.in/Madhubani-Painters-Complain-Govt-Apathy-Dwindling-Earnings-Famous-Art-Form",
        },
        body: ["A middleman isn't always bad. Finding buyers, travel and stalls are real work. The deal has to be open."],
        table: {
          head: ["Ask", "A fair answer"],
          rows: [
            ["What will the buyer pay?", "They tell you the number"],
            ["What do you keep?", "Often 30 to 50%, agreed before"],
            ["When am I paid?", "On delivery, or on a written date"],
            ["Will my name be on it?", "Yes"],
            ["If it doesn't sell?", "It comes back undamaged by a set date"],
          ],
        },
        scripts: [{ label: "To a shop or agent", text: "I'd be glad to supply [5] paintings. My price to you is ₹[amount] each. My name stays on each piece. Half now, and half when I deliver. If you'd rather sell first and pay later, I need a signed list of the works and a date for payment or return." }],
      },
      {
        heading: "Prints reach everyone. Running a press is another job",
        artist: {
          name: "Raja Ravi Varma",
          who: "Painter, 1848 to 1906",
          did: "He set up a press in 1894 so that ordinary homes could have his gods and goddesses, and they did. But other presses copied him, he had no time to manage it, and debts grew. In the early 1900s he sold it to his German printer, who kept it going.",
          learn: "Prints can carry your name far. Let someone else own the machines.",
          source: "ThePrint, 2026",
          href: "https://theprint.in/pageturner/excerpt/raja-ravi-varma-press-revolutionised-printing-modern-india/2860165/",
        },
        steps: ["Print 10 of one picture, not 500.", "Use a print shop. Don't buy a costly printer.", "Order again only when seven of the ten are sold.", "Put your name and the year on the front of every print."],
      },
      {
        heading: "Be careful with contests",
        artist: {
          name: "Molly Crabapple",
          who: "Artist and writer, New York",
          did: "One of her 15 rules is never to enter a contest that asks for new work. She says it mostly builds the name of the company that runs it. She also tells artists not to work free for rich people.",
          learn: "“Exposure” is only useful when it reaches people who buy.",
          source: "Boing Boing, 2014",
          href: "https://boingboing.net/2014/11/04/molly-crabapples-rules-for-c.html",
        },
        bullets: ["Good: a known art society, work you already have, a small fee, and you keep the rights", "Bad: new work for free, all rights go to them, or you pay for a certificate"],
      },
      {
        heading: "Keep a list of your buyers",
        body: ["An Instagram page can be locked in a day. A notebook can't. Write down each buyer's name, phone number, what they bought and one date that matters to them. Ask first if you may write to them."],
        scripts: [{ label: "Message to old buyers, twice a year", text: "Hi [name], I hope [the portrait] still looks good on your wall! I'm taking [6] orders for [Diwali]. You bought from me before, so I'm telling you first. Shall I keep one for you?" }],
      },
    ],
    practice: [
      { label: "Rights and agreements", href: "/learn/art-agreement-rights" },
      { label: "Next: steady income", href: "/learn/artists-steady-income" },
    ],
  },
  {
    slug: "artists-steady-income",
    title: "How Long It Takes, and How It Gets Steady",
    summary: "An artist's real timeline, what 1,016 artists said about money, and a simple way to build three small incomes.",
    topic: "Artist lessons",
    minutes: 3,
    short: ["It usually takes years, not months.", "Most artists have more than one income.", "A job beside your art isn't failure."],
    sections: [
      {
        heading: "One artist's real calendar",
        artist: {
          name: "Lisa Congdon",
          who: "Self-taught illustrator, USA",
          did: "She took her first painting class at 31, just for fun. She began to share her work online in 2005, had a first show in 2006, and left her job in 2007. A regular income took about three more years of struggle.",
          learn: "Starting late is fine. So is keeping your job until the art can carry you.",
          source: "Dirty Laundry interview, 2014",
          href: "https://dirtylaundrymag.com/articles/lisa-congdon/",
        },
        table: {
          head: ["Her income in 2014", "Share"],
          rows: [
            ["Illustration for clients", "about 50%"],
            ["Original art", "about 30%"],
            ["Teaching, speaking and writing", "about 20%"],
          ],
        },
      },
      {
        heading: "What 1,016 artists said",
        body: ["In 2018 The Creative Independent asked 1,016 artists about money. Three in four lived in the USA, so the amounts don't fit India, but the pattern is useful:"],
        table: {
          head: ["What they said", "How many"],
          rows: [
            ["Freelance work is one of my top three incomes", "61%"],
            ["A job outside my art is one of my top three", "42%"],
            ["Gallery sales are one of my top three", "12%"],
            ["At least three quarters of my income comes from my art", "17%"],
            ["I learned about money by trial and error", "74%"],
          ],
        },
        tip: "Private commissions alone were among the things that helped least with feeling secure. Use them to start, then add a second income.",
      },
      {
        heading: "Build three small incomes",
        body: ["Add them one at a time. An example of a steady month, not a promise:"],
        table: {
          head: ["Income", "In one month", "Amount"],
          rows: [
            ["Commissions", "5 portraits × ₹1,900", "₹9,500"],
            ["Classes", "4 Sundays × ₹2,200 after costs", "₹8,800"],
            ["Small works and prints", "12 × ₹300", "₹3,600"],
            ["Total, before materials for the art", "", "₹21,900"],
          ],
        },
      },
      {
        heading: "When can you leave your job?",
        body: ["Wait until all four are true:"],
        steps: ["Art has paid at least half of what you need, for six months in a row.", "You have three months' costs saved.", "You have orders for the next four weeks.", "Your family knows the plan and the date you'll look at it again."],
        tip: "Until then, five quiet hours a week, every week, will take you further than one tired month of trying to do it all.",
      },
    ],
    practice: [
      { label: "More ways to earn", href: "/learn/art-income-streams" },
      { label: "Your first 90 days", href: "/learn/art-90-day-plan" },
    ],
    sources: [{ label: "The Creative Independent, survey of 1,016 visual artists", href: "https://thecreativeindependent.com/artist-survey/" }],
  },
];

/** Seven days to a first sale. Ids are saved on the device, so keep them when the wording changes. */
export const FIRST_WEEK = [
  {
    weeks: "Days 1–3",
    title: "Get ready",
    tasks: [
      { id: "d1", text: "Day 1: choose one thing to sell, one size, one price" },
      { id: "d2", text: "Day 2: make one good example and photograph it by a window" },
      { id: "d3", text: "Day 3: write your offer in four lines, with your number" },
    ],
  },
  {
    weeks: "Days 4–7",
    title: "Ask",
    tasks: [
      { id: "d4", text: "Day 4: send it to 20 people you know, one by one" },
      { id: "d5", text: "Day 5: put your paper up in five shops" },
      { id: "d6", text: "Day 6: draw in public for one hour" },
      { id: "d7", text: "Day 7: thank everyone, answer every question, and offer one clear next date" },
    ],
  },
];
