import type { Guide } from "./guides";

/**
 * "Earn from your art": twelve chapters, in the order a new artist needs them. Prices, tax and law are for
 * India and were checked in December 2026; each chapter that uses them lists its sources.
 */
export const BUSINESS_PATH = "/learn/earn-from-art";

const LAW_NOTE = "Rules change. This was checked in December 2026 and is general information, so confirm your own case with a chartered accountant or lawyer.";

export const BUSINESS_GUIDES: Guide[] = [
  {
    slug: "art-business-start",
    title: "Start Here: Artist to Working Artist",
    summary: "What changes when you draw for money, whether you're ready, and how to choose one thing to sell first.",
    topic: "Art business",
    minutes: 4,
    short: ["Charge when four out of five people recognise your portraits.", "Sell one thing first.", "Set goals you control, such as five people told each week."],
    sections: [
      {
        heading: "Skill and business are two jobs",
        body: [
          "Good drawing alone doesn't bring orders. People can only buy from you if they know you exist, trust you, understand what you sell and can pay easily. That is the second job, and it can be learned like shading can.",
          "Give each job its own time. A fair split for a beginner is about two thirds making art and one third showing, replying, packing and keeping accounts.",
        ],
      },
      {
        heading: "Are you ready to charge?",
        body: ["You don't need to be a master. You need to be able to repeat a result. Try this test before you take money:"],
        steps: [
          "Draw five portraits of people you know, each from a different photo.",
          "Show each one to someone who knows the person, without saying who it is.",
          "If at least four are recognised at once, you can charge a beginner's price.",
          "If fewer are recognised, practise likeness for a month and test again. Selling a poor likeness costs you more than waiting.",
        ],
        tip: "Time yourself on all five. You will need the average to set your price.",
      },
      {
        heading: "Choose one thing to sell first",
        body: ["“I do everything” is hard to remember. “She draws pets in coloured pencil” is easy. Choose the place where these three meet:"],
        bullets: [
          "What you do well and could do fifty times without getting tired of it",
          "What people near you already pay for: couples, parents, babies, pets, homes, gods and goddesses, wedding gifts",
          "What you can finish in a time that makes the price sensible",
        ],
        tip: "Choosing isn't for ever. Sell one thing for three months, look at what people asked for, then change it if you need to.",
      },
      {
        heading: "Myths that hold artists back",
        table: {
          head: ["What people say", "What is true"],
          rows: [
            ["“You need lakhs of followers”", "Most first orders come from people who know you, and from their friends. Fifty people who trust you beat 50,000 strangers."],
            ["“Charge little and you'll get more work”", "A very low price brings the most demanding clients and leaves no time to improve."],
            ["“Real artists don't sell”", "Rembrandt and Raja Ravi Varma both lived by commissions. Selling pays for the next painting."],
            ["“Costly materials make you a professional”", "A clean drawing on good paper with four pencils is professional. Add tools when orders pay for them."],
            ["“One viral reel will do it”", "Steady posting, quick replies and happy clients bring regular work. A viral reel brings one busy week."],
          ],
        },
      },
      {
        heading: "Set goals you can control",
        body: ["You can't decide how many orders come. You can decide what you do each week, so make that the goal."],
        bullets: [
          "This week: one finished piece, three posts, five people told that you take orders",
          "Three months: ten good portfolio pieces, five paid orders, five reviews",
          "One year: a monthly income you can predict, and a price you've raised at least twice",
        ],
      },
      {
        heading: "Before you pay for a course",
        body: ["Many free classes for artists are adverts for a paid course. Some are worth it. Judge them calmly:"],
        bullets: [
          "Ask for the full list of lessons and the final price before you register",
          "Treat a countdown clock or “only today” as a sales method, not a reason to hurry",
          "Read the small print about income. “Results are exceptional” means most people don't earn that",
          "Look for work by ordinary students, not only the teacher's best three",
          "Give a separate email address and don't share your main number if you don't want sales calls",
          "Never take a loan or a card instalment plan for an art course",
        ],
        tip: "Read the twelve chapters here first. They're free, and you'll know which questions to ask.",
      },
    ],
    practice: [
      { label: "Practise likeness on front views", href: "/library?angle=front&category=face" },
      { label: "30-minute portrait class", href: "/practice?preset=portrait-30" },
    ],
  },
  {
    slug: "art-portfolio",
    title: "A Portfolio That Brings Orders",
    summary: "Ten good pieces, photographed well, with the few facts a buyer needs. How to build it before your first client.",
    topic: "Art business",
    minutes: 3,
    short: ["Show ten strong pieces, not fifty.", "Photograph them by a window.", "Say what you make, what it costs and how to order."],
    sections: [
      {
        heading: "Ten pieces, not fifty",
        body: ["People judge you by your weakest picture. Show ten strong ones, all of the thing you want to be hired for. If you want couple portraits, at least four should be couples."],
        bullets: [
          "Four or five pieces of your main offer",
          "Two that show range: a child, an older face, a dark skin tone, glasses, a beard",
          "One beside its reference photo, so people can judge the likeness",
          "One framed on a wall or held in your hands, so people see the real size",
          "One set of three step-by-step pictures",
        ],
      },
      {
        heading: "No clients yet? Make the proof",
        steps: [
          "Draw three relatives or friends from good photos, and ask if you may show the drawings.",
          "Offer two people a first-order price, clearly marked as a one-time price, in return for an honest review and a photo with the art.",
          "Draw from free references here for the rest, and say so under the picture.",
        ],
        tip: "Always write “study” or “from a reference photo” when it is one. Never show a copy, a tracing or an AI picture as your own commission.",
      },
      {
        heading: "Photograph your work with a phone",
        steps: [
          "Stand the art beside a window on a bright, cloudy day. No flash, no yellow bulb.",
          "Hold the phone level and square to the paper, a little further back, and zoom in slightly. This stops the edges bending.",
          "Tap the paper to focus, then lower the brightness a little so white paper doesn't burn out.",
          "Crop to the edges. Correct the colour until the paper looks like the paper in front of you.",
          "Take one more picture at an angle, and one close-up of the best detail.",
        ],
        tip: "Don't make the photo look better than the art. A client who opens a duller picture feels cheated.",
      },
      {
        heading: "Write a short introduction",
        body: ["Four lines are enough: who you are, what you make, what it costs from, and how to order."],
        scripts: [
          {
            label: "Profile introduction",
            text: "I'm [name], a portrait artist in [city].\nI draw couples and families in pencil and coloured pencil, from your photo.\nA4 from ₹[price] · ready in about [10] days · delivered across India.\nTo order: send a clear photo on WhatsApp [number].",
          },
        ],
      },
      {
        heading: "Where to keep it",
        bullets: [
          "An Instagram page used only for art, with your three best pieces and a price post pinned at the top",
          "A WhatsApp Business catalogue, so you can send one link with prices",
          "A simple PDF of six pages for offices, designers and older clients",
          "A small folder of real originals to carry. Nothing sells a drawing like the drawing",
        ],
      },
    ],
    practice: [
      { label: "Faces of every age", href: "/library?q=every-age" },
      { label: "Two people together", href: "/library?q=two-people" },
      { label: "Your journal", href: "/journal" },
    ],
  },
  {
    slug: "art-pricing",
    title: "What to Charge",
    summary: "A clear way to set a price, what other artists in India publish, and how to raise your price without losing people.",
    topic: "Art business",
    minutes: 4,
    short: ["Price = materials + your hours + packing + something extra.", "Never lower the price of the same thing. Offer a smaller one.", "Raise it after every ten good orders."],
    sections: [
      {
        heading: "Work out your price",
        body: [
          "A price has four parts: materials, your hours, packing and delivery, and something extra. The extra pays for quiet weeks, spoiled paper, new brushes and the hours you spend replying.",
          "Change the numbers below to your own. They stay on your device.",
        ],
        tool: "price",
      },
      {
        heading: "What other artists publish",
        body: ["These are prices for one face that three Indian portrait artists showed on their websites in December 2026. They are examples to compare with, not a rule."],
        table: {
          head: ["Artist", "Medium", "About A4", "About A3"],
          rows: [
            ["Sancha Bir Subba, Sikkim (delivery extra)", "Pencil", "₹1,800", "₹3,000"],
            ["", "Coloured pencil", "₹2,400", "₹4,000"],
            ["Deepak's Art, Delhi (delivery included)", "Pencil", "₹1,600", "₹3,000"],
            ["", "Coloured pencil", "₹2,400", "₹3,800"],
            ["", "Watercolour", "₹2,400", "₹4,500"],
            ["Minal's Art Studio", "Black and white", "₹8,450", "₹12,500"],
            ["", "Colour", "₹10,650", "₹16,950"],
          ],
        },
        tip: "The same size sells for ₹1,600 or ₹8,450. Style, reputation and service make the difference, not the paper. A second face costs extra too: the first two artists add about ₹800 to ₹2,500 at these sizes.",
      },
      {
        heading: "If your price comes out too high",
        body: ["Beginners are slow, so the sum may be more than people will pay. Don't hide the problem by working for ₹20 an hour for ever. Change one of these:"],
        bullets: [
          "Offer a smaller size or a simpler version, such as head only with no background",
          "Get faster with timed practice, not by cutting care",
          "Accept a lower hourly rate for your first ten orders, write it down as a decision, and set the date it ends",
          "Look for clients who value it more, such as gifts for weddings, anniversaries and parents",
        ],
      },
      {
        heading: "Make three choices, not one",
        body: ["Three clear choices help people decide. Most will choose the middle one, so make that the piece you like making."],
        table: {
          head: ["Choice", "What they get", "Example price"],
          rows: [
            ["Small", "A4 pencil, one face, no background, rolled or flat", "₹1,900"],
            ["Standard", "A3 pencil, one face and shoulders, soft background, backing board", "₹3,900"],
            ["Special", "A3 coloured pencil, up to two faces, framed", "₹8,500"],
          ],
        },
      },
      {
        heading: "When and how to raise it",
        bullets: [
          "Raise your price when you're booked for more than three weeks, or after every ten good orders",
          "Go up by 15 to 25 per cent each time",
          "Tell old clients two weeks early and keep your word on any price already agreed",
          "Never lower the price of the same thing. Offer a smaller thing instead",
        ],
        scripts: [
          { label: "Telling people the price will go up", text: "From 1 [month] my A4 portraits will be ₹[new price]. If you've been thinking about one, orders confirmed before then are at the present price of ₹[old price]." },
          { label: "When someone asks for a discount", text: "Thank you for asking. I can't lower the price of this size because it takes me about [10] hours. If ₹[budget] is what you'd like to spend, I can do a smaller head study for that. Shall I send an example?" },
        ],
      },
      {
        heading: "Clients in other countries",
        body: ["Charge for the skill, not for where you live. For example, one Delhi artist lists the same A4 pencil portrait at ₹1,600 in India and US $90 abroad, with export packing and courier included. Look at what portrait artists in the client's own country charge, and place yourself where your quality fits."],
        bullets: [
          "Quote in one currency and say who pays the bank or PayPal fee",
          "Say clearly that import tax in their country is paid by the buyer",
          "Take full payment before you send anything abroad",
        ],
      },
    ],
    practice: [
      { label: "Time a portrait", href: "/practice?preset=portrait-30" },
      { label: "Next: finding work near you", href: "/learn/art-clients-nearby" },
    ],
    sources: [
      { label: "Deepak's Art, portrait prices", href: "https://deepaksart.in/portrait-pricing" },
      { label: "Minal's Art Studio, pricing", href: "https://artbyminal.com/pricing" },
      { label: "Sancha Bir Subba, commission artwork", href: "https://sanchabirsubba.com/commission-artwork/" },
    ],
  },
  {
    slug: "art-clients-nearby",
    title: "Finding Work Near You",
    summary: "Your first ten clients are probably in your phone. Then come cafés, frame shops, schools, weddings and offices.",
    topic: "Art business",
    minutes: 3,
    short: ["Write to fifty people you know, one by one.", "Leave a sample at a frame shop or photo studio.", "Start gift ideas six weeks before a festival."],
    sections: [
      {
        heading: "Begin with people who know you",
        steps: [
          "Write a list of fifty people: family, old classmates, teachers, neighbours, past colleagues.",
          "Send each one a personal message. Not a group broadcast.",
          "Ask for help spreading the word, not for an order. It's easier to say yes to.",
          "Thank everyone who shares it, and tell them when it brings an order.",
        ],
        scripts: [
          { label: "Message to someone you know", text: "Hi [name], I've started taking portrait orders, in pencil, from a photo. Here are two I made this month. If anyone you know needs a gift for a wedding, anniversary or retirement, would you share my page? [link] It would really help me start." },
        ],
      },
      {
        heading: "Places that can send you work",
        table: {
          head: ["Who", "What they need", "What to offer"],
          rows: [
            ["Photo studios and frame shops", "Something extra to sell", "Leave one framed sample. Pay them 10 to 15% of each order they send"],
            ["Wedding planners and photographers", "Gifts and guest entertainment", "Couple portraits from their photos, or live sketching at the event"],
            ["Cafés and small hotels", "Walls that aren't empty", "A free month-long display with price cards and your QR code, or a paid mural"],
            ["Interior designers", "Art in a certain size and colour", "Six pages of samples, and a promise about dates"],
            ["Schools and housing societies", "Weekend classes, wall painting", "One free demonstration, then a paid batch"],
            ["Offices", "Farewell and award gifts", "A portrait with a quick delivery date and a proper bill"],
            ["Vets, pet shops and pet groups", "Gifts and memorials", "Pet portraits, with a sample of a local dog"],
          ],
        },
      },
      {
        heading: "How to walk in and ask",
        steps: [
          "Go at a quiet hour, not at lunch or on a festival day.",
          "Say who you are and show one real piece before you talk about money.",
          "Ask one small question: “May I leave this sample here for two weeks?”",
          "Write down the owner's name and come back on the day you said.",
        ],
        scripts: [
          { label: "Message to a café, designer or planner", text: "Hello [name], I'm [your name], a portrait artist in [area]. I noticed [something true about their place]. I'd like to show you three pieces that could suit it. May I come by for ten minutes on [day] at a quiet time? My work: [link]" },
        ],
      },
      {
        heading: "Stalls, fairs and live sketching",
        bullets: [
          "Take small things people can buy at once: ₹100 to ₹500 prints, cards and bookmarks",
          "Draw while you sit there. A working artist gathers a crowd; a waiting one doesn't",
          "Show prices on every item. Many people won't ask",
          "Collect names and numbers in a notebook, with their permission, and write to them within two days",
          "Add up the stall fee, travel and food before you say yes. Know how many sales cover the cost",
        ],
      },
      {
        heading: "Plan by the calendar",
        body: ["Portraits are gifts, so orders follow dates. Start showing gift ideas five to six weeks early, and announce your last order date."],
        table: {
          head: ["When", "What people buy"],
          rows: [
            ["January to February", "Valentine's Day couples, wedding gifts"],
            ["April to June", "Mother's Day, Father's Day, summer classes for children"],
            ["August to September", "Raksha Bandhan, Teachers' Day, Ganesh Chaturthi"],
            ["October to November", "Durga Puja, Diwali gifts, office gifts"],
            ["November to February", "Wedding season, new homes, New Year gifts"],
          ],
        },
        tip: "Ask every client for the date of the next birthday or anniversary they care about. Write to them six weeks before it.",
      },
    ],
    practice: [
      { label: "Fast sketches for live events", href: "/practice" },
      { label: "Next: finding work online", href: "/learn/art-clients-online" },
    ],
  },
  {
    slug: "art-clients-online",
    title: "Finding Work Online",
    summary: "A simple weekly routine for Instagram, WhatsApp and Google, and what the art marketplaces really take.",
    topic: "Art business",
    minutes: 4,
    short: ["Use Instagram to be found and WhatsApp to talk.", "Post three times a week, and show a starting price.", "Count orders, not likes."],
    sections: [
      {
        heading: "Use two places well",
        body: ["Pick one place where new people find you, and one where they talk to you. For most artists in India that is Instagram and WhatsApp Business. Add a third only when these two run smoothly."],
      },
      {
        heading: "Make your page answer five questions",
        body: ["A stranger should learn these within ten seconds of opening your page:"],
        bullets: ["What do you make?", "Is it good?", "What does it cost, from?", "Where do you deliver, and how soon?", "How do I order?"],
        tip: "“DM for price” loses shy buyers. Show a starting price.",
      },
      {
        heading: "What to post",
        table: {
          head: ["Type", "Example", "Why it works"],
          rows: [
            ["The making", "A 20-second clip from first line to finished eye", "People trust what they see being made"],
            ["The person", "The moment the client opens it, with permission", "Shows the feeling they are buying"],
            ["The teaching", "“Why this nose looked wrong, and how I fixed it”", "Shows skill without boasting"],
            ["The offer", "Price list, last order date, one place left this month", "Tells people it's for sale"],
          ],
        },
        body: ["For every four posts, make about two of the making, one of a person or a lesson, and one clear offer. Many artists forget the offer completely."],
      },
      {
        heading: "A weekly routine of about four hours",
        steps: [
          "Record while you draw all week. Prop the phone above the paper and don't stop work for it.",
          "Saturday, 90 minutes: cut three short clips and write three captions.",
          "Post on three fixed days, for example Monday, Wednesday and Friday evening.",
          "Ten minutes a day: answer every comment and message, then leave a useful comment on five local pages.",
          "Sunday, ten minutes: note which post brought an enquiry. Make more like that one.",
        ],
        tip: "Count enquiries and orders, not likes. A post with 200 likes and two orders beats one with 20,000 likes and none.",
      },
      {
        heading: "Captions that help people find you",
        bullets: [
          "Put the real words people search for: “pencil portrait from photo, Patna” with your own city",
          "Add your city to your page name and use a few exact hashtags, not thirty general ones",
          "Make a free Google Business Profile if clients can visit you or you visit them, and ask for reviews there",
          "Don't buy followers. They never order, and the page is then shown to fewer real people",
        ],
      },
      {
        heading: "Marketplaces and what they take",
        table: {
          head: ["Place", "What it costs you", "Good for"],
          rows: [
            ["Your own page and WhatsApp", "No commission. You do all the work", "Portraits and local orders"],
            ["Etsy", "$0.20 for each listing, 6.5% of the sale, and a payment fee. Up to 15% more if their advert made the sale", "Prints, small originals and custom work for buyers abroad"],
            ["Saatchi Art", "40% of the price of an original", "Finished paintings in a clear style"],
            ["A gallery", "Often 30 to 50%. Ask before you leave any work", "A group of works, not single portraits"],
          ],
        },
        body: ["Fees change, and rules for new sellers in India change too, so read the platform's own fee page before you set prices. Add the fee to your price. Don't take it out of your wage."],
      },
      {
        heading: "Paid adverts: wait",
        body: ["Don't pay for adverts until people already order from your normal posts. Then put a small fixed amount, such as ₹200 a day for five days, behind the one post that has already brought orders. Show it only in cities you can deliver to. If it doesn't bring back its cost, stop."],
      },
    ],
    practice: [
      { label: "References with strong light for reels", href: "/library?lighting=dramatic" },
      { label: "Next: a commission, step by step", href: "/learn/art-commission-steps" },
    ],
    sources: [
      { label: "Etsy, selling fees for India", href: "https://www.etsy.com/in-en/sell" },
      { label: "Fee comparison, November 2026", href: "https://launchmystore.io/blog/how-to-sell-art-online" },
    ],
  },
  {
    slug: "art-commission-steps",
    title: "A Commission, Step by Step",
    summary: "From the first message to the review: nine steps, with messages you can copy, so both sides always know what happens next.",
    topic: "Art business",
    minutes: 4,
    short: ["Take half the money before you start.", "Get a yes on the line drawing before you shade.", "Collect the rest before you send it."],
    sections: [
      {
        heading: "The nine steps",
        steps: [
          "Enquiry: reply the same day, warmly and shortly.",
          "Questions: size, medium, how many faces, date needed, city.",
          "Photo check: accept it, or ask for a better one.",
          "Quote: price, what's included, finish date, how to confirm.",
          "Advance: 50% before you start. No advance, no work.",
          "Line drawing: send it and get a yes before you shade.",
          "One progress picture at the halfway point.",
          "Final picture: get a yes, collect the balance, then send.",
          "Two days after it arrives: ask how it is, and ask for a review.",
        ],
      },
      {
        heading: "First reply and questions",
        scripts: [
          { label: "First reply", text: "Hi [name], thank you for writing! Yes, I can draw this for you. To give you a price, may I ask:\n1. How many people or pets?\n2. Which size: A4 or A3?\n3. Pencil or colour?\n4. When do you need it, and in which city?\nPlease send the photo as a document so it stays sharp." },
          { label: "Follow-up after three quiet days", text: "Hi [name], just checking if you'd still like the portrait. I have [two] places left this month. If the time isn't right, that's completely fine." },
        ],
        tip: "Follow up once. After that, leave them in peace. Many come back months later.",
      },
      {
        heading: "Judge the photo honestly",
        body: ["Most bad portraits begin with a bad photo. Say no to it kindly before you start, not after."],
        bullets: [
          "Both eyes are sharp when you zoom in",
          "Light comes from one side. Flash from the front flattens a face",
          "The camera was at eye level. A close selfie makes the nose too big",
          "There are no beauty filters",
          "For someone who has died, ask for three or four photos and use them all to understand the face",
        ],
        scripts: [
          { label: "Asking for a better photo", text: "This is a lovely moment, but the eyes are blurred when I zoom in, and I'd have to guess them. Do you have another from the same day, or could you take one by a window? I want it to really look like [her]." },
        ],
      },
      {
        heading: "Send a clear quote",
        scripts: [
          {
            label: "Quote",
            text: "Here's your quote, [name]:\n\nA3 pencil portrait, two faces, soft background\nPrice: ₹[total], including packing and delivery in India\nReady by: [date], if the advance arrives by [date]\nIncludes: one round of changes on the line drawing and one small change at the end\nTo confirm: ₹[half] by UPI to [your UPI ID]. The rest is due when you approve the final photo, before I send it.\n\nThis price is good for 7 days.",
          },
        ],
      },
      {
        heading: "Agree on the drawing early",
        body: ["Changing a line takes five minutes. Changing a finished face takes five hours. So ask for changes at the line stage."],
        scripts: [
          { label: "Line drawing for approval", text: "Here's the line drawing. Please check the shape of the face, the hair, and who stands where. Changes are easy now and hard after shading. If you're happy, reply “go ahead” and I'll start." },
          { label: "Final picture", text: "It's finished! Here are three photos in daylight. If you're happy with it, please send the balance of ₹[amount] and your full address with PIN code and phone number. I'll pack it tomorrow and send you the tracking number." },
        ],
      },
      {
        heading: "Finish well",
        body: ["The end is what people remember. Sign the work, write the date and paper on the back, and add a small handwritten card with care advice: keep it out of direct sun and damp, and frame it behind glass with a mount."],
        scripts: [
          { label: "Asking for a review", text: "I hope [name] liked it! If you have two minutes, a short review would help me a lot: [link]. And may I share a photo of the portrait on my page? A no is completely fine." },
        ],
      },
    ],
    practice: [
      { label: "Lay in a line drawing", href: "/learn/head-proportions" },
      { label: "Next: agreements, rights and safe payment", href: "/learn/art-agreement-rights" },
    ],
  },
  {
    slug: "art-agreement-rights",
    title: "Agreements, Rights & Safe Payment",
    summary: "One page that prevents most quarrels, who owns the copyright in India, which photos you may use, and the payment tricks to know.",
    topic: "Art business",
    minutes: 5,
    short: ["Write down the price, the date and who owns the copyright.", "Use only photos you have permission for.", "You never enter a PIN or scan a code to receive money."],
    sections: [
      {
        heading: "A simple written agreement",
        body: ["It doesn't have to look like a legal paper. For small orders, a WhatsApp message that the client answers with “I agree” is far better than nothing. For large orders, murals and companies, have both sides sign, and ask a lawyer to read it once."],
        scripts: [
          {
            label: "Commission agreement",
            text: "COMMISSION AGREEMENT\n\nArtist: [name, phone]\nClient: [name, phone, address]\nDate: [date]\n\n1. The work: [A3 pencil portrait of two people, from the photo sent on (date)].\n2. Price: ₹[total]. Advance ₹[half] to begin. Balance before delivery.\n3. Finish date: [date], if the advance and photo arrive by [date].\n4. Changes: one round on the line drawing, one small change at the end. More changes cost ₹[amount] each.\n5. If the client cancels: before the line drawing, the advance is returned less ₹[amount] for materials and time. After approval of the line drawing, the advance isn't returned.\n6. If the artist can't finish: the full advance is returned within 7 days.\n7. Delivery: by [courier], packed by the artist. If it arrives damaged, the client sends photos within 48 hours and the artist repairs it, remakes it or returns the money.\n8. Copyright: the artist keeps the copyright. The client owns the original and may display it, share photos of it and leave it to their family. Prints for sale or business use need written permission and a separate fee.\n9. Showing the work: the artist may / may not show it in a portfolio. (Choose one.)\n10. The photo: the client confirms they may use the photo for this portrait.\n\nAgreed by client: ______   Agreed by artist: ______",
          },
        ],
      },
      {
        heading: "Who owns the copyright?",
        body: [
          "This surprises most artists. In India, the artist normally owns the copyright in a painting. But when someone pays you to make a painting or a portrait, section 17(b) of the Copyright Act says the person who paid is the first owner, unless you agreed something else.",
          "So if you want to make prints of a commission, use it on a product or keep control of it, point 8 of the agreement matters. Write it before you begin.",
          "For work you make on your own and sell later, you keep the copyright. The buyer gets the object, not the right to print it.",
        ],
        tip: LAW_NOTE,
      },
      {
        heading: "Which photos may you use?",
        table: {
          head: ["Photo", "Can you draw it and sell the drawing?"],
          rows: [
            ["You took it, and the person agreed", "Yes"],
            ["The client's family photo", "Usually yes, for that client. Ask them to confirm they may use it"],
            ["A studio or wedding photographer's photo", "Ask the client to check with the photographer, or have a line about it in the agreement"],
            ["From Pinterest, Instagram, Google or a magazine", "Not without permission. Keep it as private practice"],
            ["Free licence or public domain", "Yes, if the licence allows it. Keep the link and give credit when asked"],
            ["A film star or cricketer", "Be careful. The photographer has rights, and courts in India also protect a famous person's name and face from use for business"],
            ["An AI-made picture", "Fine for practice. Tell the buyer, and don't call it a real person"],
          ],
        },
      },
      {
        heading: "Payment tricks to know",
        body: ["Artists are often targeted because they sell to strangers. Remember one rule: you never scan a code or enter your UPI PIN to receive money. Those only send money out."],
        bullets: [
          "“Scan this QR to get your advance.” It is a payment from you to them",
          "“I paid too much by mistake, please return the rest.” Check your bank balance, not the screenshot or the SMS",
          "A buyer who never asks about the art, agrees at once and is in a great hurry, often with a uniform in the profile picture",
          "An overseas buyer whose “own courier” needs a fee from you first",
          "A page that will feature your art, or a contest that will accept it, if you pay",
        ],
        tip: "If money has gone, call 1930 at once and report it at cybercrime.gov.in. Then tell your bank. The first hours matter most.",
      },
      {
        heading: "Protect your pictures online",
        bullets: [
          "Post images about 1,200 pixels wide, not the full scan",
          "Put a small signature where it can't be cropped off easily",
          "Keep the raw photos, sketches and dates. They prove the work is yours",
          "If someone copies you, take screenshots, ask politely once, then use the platform's copyright report form",
        ],
      },
    ],
    practice: [
      { label: "Free references with licences", href: "/library?q=public-domain" },
      { label: "Museum pictures you may use", href: "/archive" },
      { label: "Next: packing and sending", href: "/learn/art-packing-shipping" },
    ],
    sources: [
      { label: "Copyright Act 1957, section 17", href: "https://indiankanoon.org/doc/1404402/" },
      { label: "How QR code scams work", href: "https://cyberdefence.org.in/blog/qr-code-scam/" },
      { label: "Celebrity photographs and personality rights", href: "https://conventuslaw.com/report/india-where-copyright-ends-and-personality-rights-begin-the-legal-position-on-celebrity-photographs/" },
    ],
  },
  {
    slug: "art-packing-shipping",
    title: "Packing & Sending Art Safely",
    summary: "How to pack a drawing, a canvas and a framed piece, when paint is dry enough, and what to do if something breaks.",
    topic: "Art business",
    minutes: 3,
    short: ["Make sure it's really dry.", "Two stiff boards, a plastic bag, a box with padding.", "Photograph the packing."],
    sections: [
      {
        heading: "Is it dry enough?",
        table: {
          head: ["Medium", "Before you wrap it"],
          rows: [
            ["Pencil and charcoal", "Two or three light coats of fixative, each left to dry"],
            ["Watercolour", "One full day, flat"],
            ["Acrylic", "At least two days if thin. Thick paint can need weeks"],
            ["Oil", "Dry to the touch is not enough. Press a fingernail into the thickest part: it should be firm. A thin painting may need two to three weeks, a thick one a month or two"],
          ],
        },
        tip: "Tell oil clients the drying time in the quote. A soft painting sent on time arrives ruined on time.",
      },
      {
        heading: "Pack a drawing on paper",
        steps: [
          "Put it in a clear, acid-free sleeve, or cover the front with glassine or butter paper.",
          "Fix it to a stiff board with paper corners. No tape on the art.",
          "Put a second board on top, 3 cm larger on every side, and tape the boards together.",
          "Seal it in a plastic bag against rain.",
          "Wrap it in bubble wrap, put it in a flat box, and write “Do not bend” on both sides.",
        ],
      },
      {
        heading: "Pack a canvas or a framed piece",
        steps: [
          "Cover the front with glassine, taped to the back only.",
          "Add foam corners, then a sheet of foam board over the face.",
          "Wrap two layers of bubble wrap with the bubbles facing out.",
          "Put it in a box with about 5 to 8 cm of padding on every side.",
          "For anything costly, put that box in a second, larger box with padding between them.",
          "Shake it. If anything moves, open it and add more padding.",
        ],
        tip: "Use acrylic sheet instead of glass for anything that goes by courier. Broken glass cuts the picture.",
      },
      {
        heading: "Sending it",
        bullets: [
          "Ask two couriers and India Post Speed Post for a price by size as well as weight. Large light boxes are charged by size",
          "Ask what the cover for damage really includes. Many couriers exclude art and glass, so get the answer in writing",
          "Film the packing in one take and photograph the sealed box and label",
          "Send the tracking number the same day, and say which day it should arrive",
          "Ask the client to film the opening. It helps both of you if there's a claim",
        ],
      },
      {
        heading: "Sending abroad",
        body: [
          "Sales to other countries count as exports, so the parcel needs a customs form with a true description and value. India Post's export centres, called Dak Ghar Niryat Kendra, ask for an Importer-Exporter Code, which costs ₹500, and a GST number. Private couriers can explain which papers they need and may file them for you.",
          "Never write “gift” on something you sold. The buyer may have to pay import tax, so say that in the quote.",
        ],
        tip: "For small works abroad, a high-quality scan that the client prints locally can avoid shipping altogether. Price it as a licence for one print.",
      },
      {
        heading: "If it arrives damaged",
        steps: [
          "Reply at once: “I'm sorry. I'll make this right.” Don't begin with whose fault it is.",
          "Ask for photos of the box, the label and the art.",
          "Raise the courier claim the same day.",
          "Offer to repair it, remake it or return the money, as your agreement says.",
          "Write down what failed and change your packing.",
        ],
      },
    ],
    practice: [{ label: "Next: money, tax and papers", href: "/learn/art-money-tax" }],
    sources: [
      { label: "Packing art safely", href: "https://moveart.mfautomations.ai/blog/art-shipping-packing-guide" },
      { label: "Paint drying and shipping", href: "https://www.simplfulfillment.com/blog/how-to-ship-fragile-items" },
      { label: "India Post, export by post", href: "https://www.indiapost.gov.in/mail&Parcel/mailproducts/internationalservices/exppostalchannel" },
    ],
  },
  {
    slug: "art-money-tax",
    title: "Money, Tax & Papers in India",
    summary: "A record that takes ten minutes a week, what GST and income tax mean for a small artist, and which registrations are free.",
    topic: "Art business",
    minutes: 4,
    short: ["Keep art money in its own account.", "Write down every order, its cost and its hours.", "Ask an accountant before you sell to another state."],
    sections: [
      {
        heading: "Keep the money separate",
        steps: [
          "Open a second savings account and use its UPI ID for art only.",
          "Each time money arrives, move part of it: about 20% for materials and tools, 10% for tax and emergencies.",
          "Pay yourself the rest on one fixed day a month.",
          "Keep every bill for materials, courier and travel. A phone photo in one folder is enough to start.",
        ],
      },
      {
        heading: "Ten minutes a week",
        body: ["One notebook page or one spreadsheet with these columns tells you nearly everything you need to know:"],
        table: {
          head: ["Date", "Client", "Work", "Hours", "Costs", "Received", "Found me through"],
          rows: [
            ["4 Jan", "Asha", "A4 pencil, 1 face", "8", "₹350", "₹1,900", "Cousin"],
            ["11 Jan", "Rohit", "A3 pencil, 2 faces", "15", "₹600", "₹4,900", "Reel"],
          ],
        },
        tip: "Take costs away from what you received and divide by the hours. Asha's portrait paid ₹194 an hour; Rohit's paid ₹287. Now you know which work to look for.",
      },
      {
        heading: "Give a proper bill",
        scripts: [
          { label: "Simple bill (if you have no GST number)", text: "BILL No. [001]          Date: [date]\n\nFrom: [your name, address, phone, PAN if asked]\nTo: [client name, address]\n\nOriginal pencil portrait, A3, two faces      ₹[amount]\nPacking and delivery                          ₹[amount]\nTotal                                         ₹[amount]\n\nAdvance received on [date]                    ₹[amount]\nBalance received on [date]                    ₹[amount]\n\nNot registered under GST.\nThank you. [signature]" },
        ],
      },
      {
        heading: "GST: when does it matter?",
        bullets: [
          "Within your own state, you usually don't need to register until your sales pass ₹40 lakh a year for goods, or ₹20 lakh if you also sell services such as classes. Some states have lower limits",
          "Sending goods you sold to another state is different. It can require registration even when your sales are small. Many artists don't know this",
          "Makers of listed handicrafts, including folk paintings such as Madhubani, have an exception while they stay under the limit. They need a PAN and an e-way bill",
          "Services such as online classes, sold to other states, don't need registration below the limit",
          "The rate on hand-made paintings and drawings is 5% since 22 September 2025",
        ],
        scripts: [{ label: "Ask a chartered accountant before your first order out of state", text: "I sell hand-drawn portraits to people in other states. My sales are about ₹[amount] a year. Is this goods or a service, and do I have to register for GST?" }],
        tip: LAW_NOTE,
      },
      {
        heading: "Income tax in simple words",
        body: [
          "Money from art is income, even in cash. Since 1 April 2026 the Income-tax Act, 2025 applies.",
          "Small businesses can use a simple method in section 58. You count 6% of what you received by bank or UPI, and 8% of the rest, as profit, or more if you really earned more. Then you don't have to keep full books.",
          "Under the new tax regime, a resident with total income up to ₹12 lakh generally pays no tax after the rebate. You may still have to file a return, and a return also helps when you want a loan or a visa.",
        ],
        tip: "If you have a job as well, the salary and the art income are added together. Ask before you file.",
      },
      {
        heading: "Free registrations worth having",
        table: {
          head: ["What", "Who it's for", "Why"],
          rows: [
            ["Udyam (MSME)", "Any small business, including an artist", "Free and online. Helps with bank loans and with companies that pay late"],
            ["Pehchan artisan card", "Makers of listed handicrafts and folk arts", "Free. Lets you apply for stalls at government craft fairs, about 200 a year"],
            ["Importer-Exporter Code", "Anyone who sells goods abroad", "₹500, online"],
          ],
        },
        tip: "Apply only on the official government sites. Agents charge for forms that are free.",
      },
    ],
    practice: [{ label: "Next: more ways to earn", href: "/learn/art-income-streams" }],
    sources: [
      { label: "GST on art in India after 2025", href: "https://witzzart.com/help/journal/gst-on-art-india" },
      { label: "Institute of Chartered Accountants, GST registration handbook", href: "https://www.tgct.gov.in/tgportal/GST/GstHandbook/Handbook_on_Registration_under_GST_November(3rd)_2025_Edition.pdf" },
      { label: "Section 58 explained", href: "https://taxsocial.pro/article/presumptive-taxation-section-58-income-tax-act-2025-tax-year-2026-27" },
      { label: "Government craft fairs, how to apply", href: "https://archive.pib.gov.in/newsite/PrintRelease.aspx?relid=238945" },
    ],
  },
  {
    slug: "art-income-streams",
    title: "More Ways to Earn from Art",
    summary: "Prints, classes, murals, live sketching, licensing, exhibitions and scholarships: what each needs and when to add it.",
    topic: "Art business",
    minutes: 4,
    short: ["Add a second income after 15 to 20 orders.", "Classes are often the steadiest.", "Try one at a time, for three months."],
    sections: [
      {
        heading: "Why one income isn't enough",
        body: ["Commissions stop when you stop. Add a second income that suits you once the first is steady, usually after 15 to 20 orders. Add one at a time and give it three months."],
        table: {
          head: ["Way to earn", "Good if you", "Begin with"],
          rows: [
            ["Prints and cards", "Have your own designs people already like", "20 prints of one picture, not five each of ten"],
            ["Classes", "Enjoy explaining", "One free class, then four Sundays for five students"],
            ["Murals", "Like working large and on your feet", "One small wall at a low price for photos, then price by the square foot"],
            ["Live sketching", "Are fast: a likeness in 10 minutes", "One friend's event, then a fee for each hour"],
            ["Licensing", "Make patterns, characters or strong scenes", "One small company, one product, one year"],
            ["Exhibitions", "Have 8 to 12 works that belong together", "A group show"],
            ["Digital goods", "Can make useful files", "One brush set, colouring page or tutorial"],
          ],
        },
      },
      {
        heading: "Teaching: the steadiest second income",
        steps: [
          "Teach one small skill in 60 minutes, such as “draw an eye that looks alive”.",
          "Plan it as 10 minutes showing, 35 drawing, 15 correcting.",
          "Keep the group to five or six at first.",
          "Take the fee for the month before the first class.",
          "Show students' progress side by side, with permission. For a child, ask the parent.",
        ],
        tip: "For children's classes, keep a parent or a second adult in the room, and keep the door open.",
      },
      {
        heading: "Prints without waste",
        bullets: [
          "Only print work whose copyright is yours. See the chapter on agreements",
          "Ask for one proof print and compare it with the original in daylight",
          "Use acid-free cotton paper and pigment ink if you call it an art print",
          "A limited edition is a promise. If you write 12/50, never print number 51",
          "Set the price at three to four times the printing cost, plus packing",
        ],
      },
      {
        heading: "Licensing: rent the picture, don't sell it",
        body: ["When a company wants your picture on a product or a book, they need permission for a certain use. Write down five things: which picture, on what, where, for how long, and for how much. Ask for part of the money before you send the file."],
        tip: "Be careful with contests that say “all entries become our property”. That can cost you every right for a chance at a prize.",
      },
      {
        heading: "Exhibitions and galleries",
        bullets: [
          "Visit a gallery three times before you write to it. Learn what it shows",
          "Send five pictures, sizes, prices and four lines about you. Not a zip file of eighty",
          "Get a signed list of the works you leave, the commission, who pays for damage, and when you'll be paid",
          "Think hard before paying to exhibit. Ask how many works were sold at the last show",
        ],
      },
      {
        heading: "Scholarships and free training in India",
        table: {
          head: ["What", "For whom", "What it gives"],
          rows: [
            ["Lalit Kala Akademi scholarship", "Artists aged 21 to 35, working at one of its regional centres", "₹20,000 a month for one year, up to 75 people a year"],
            ["Ministry of Culture, scholarship for young artistes", "Aged 18 to 25, with five years' training. Visual arts applicants need a BFA or equal", "₹5,000 a month for two years"],
            ["Upendra Maharathi Shilp Anusandhan Sansthan, Patna", "People living in Bihar", "Free six-month courses in 18 crafts, including Madhubani and Tikuli painting, with a ₹1,000 monthly stipend"],
          ],
        },
        body: ["Dates and age limits change each year, so read the official page before you apply. Other states have similar craft institutes: search your state's name with “handicraft training”."],
      },
    ],
    practice: [
      { label: "Quick poses for live sketching", href: "/practice" },
      { label: "Learn a head in ten lines, to teach it", href: "/learn/head-proportions" },
      { label: "Next: when things go wrong", href: "/learn/art-difficult-moments" },
    ],
    sources: [
      { label: "Lalit Kala Akademi scholarship", href: "https://lalitkala.gov.in/scholarship" },
      { label: "Scholarships to young artistes, CCRT", href: "https://ccrtindia.gov.in/scholarship-fellowship/scheme-for-scholarships-to-young-artistes/" },
      { label: "Free craft training, Patna", href: "https://umsas.org.in/6-month-handicraft-training-program/" },
    ],
  },
  {
    slug: "art-difficult-moments",
    title: "When Things Go Wrong",
    summary: "Free work, endless changes, late payment, an unhappy client, no orders at all: what to say, and how to stay well.",
    topic: "Art business",
    minutes: 4,
    short: ["Decide your rule about free work now.", "Tell people early when you're late.", "The art stays with you until it's paid for."],
    sections: [
      {
        heading: "“Can you do it for free?”",
        body: ["Decide your rule now, before anyone asks. For example: two free pieces a year, for a cause or a person you choose. Everyone else pays."],
        scripts: [
          { label: "From a friend or relative", text: "I'd love to draw this for you. Art is my work now, so I charge for it, but I can give you a family price of ₹[amount]. Shall I put you down for [month]?" },
          { label: "From a page or brand that offers “exposure”", text: "Thank you for thinking of me. I don't work for exposure, but my fee for this would be ₹[amount]. If there's no budget this time, please keep me in mind for the next one." },
        ],
      },
      {
        heading: "“It doesn't look like her”",
        steps: [
          "Breathe, thank them, and don't defend it for an hour.",
          "Ask one exact question: “Is it the eyes, the mouth or the shape of the face?”",
          "Put the drawing over the photo on your phone and check it yourself.",
          "If you made a mistake, fix it free and quickly.",
          "If the drawing is right but they imagined someone younger or thinner, offer one paid change.",
          "If you can't agree, return the money your agreement says and keep the drawing. One refund is cheaper than one angry story.",
        ],
      },
      {
        heading: "Changes that never end",
        scripts: [
          { label: "After the agreed changes are used", text: "I've made the changes we agreed. I can do this one too. It'll take about [3] hours, so it's ₹[amount] more, and the new date would be [date]. Shall I go ahead?" },
        ],
      },
      {
        heading: "When you're late",
        body: ["Tell them before the date, not after. Give a new date you're sure of, and offer something small. People forgive a delay. They don't forgive silence."],
        scripts: [{ label: "Telling a client about a delay", text: "Hi [name], I need to tell you early that the portrait won't be ready on [date]. [One short true reason.] It'll be ready on [new date], and I'll pay for the faster delivery. If that doesn't work for you, I'll return your advance today." }],
      },
      {
        heading: "When the client doesn't pay",
        body: ["This is why the art stays with you until the balance arrives. Remind them on day 3, day 7 and day 14, politely, with the amount and your UPI ID. After 30 days, keep the advance as agreed and stop. For a company, send a numbered bill with a due date. If you have a Udyam registration, there's a government process for late payment."],
      },
      {
        heading: "A month with no orders",
        steps: [
          "Look at your record. Did people ask and not buy, or did nobody ask?",
          "Nobody asked: show more. Message ten past clients and visit three new places.",
          "They asked but didn't buy: look at your replies, your price list and your photos.",
          "Make one new portfolio piece of what you want to be hired for.",
          "Keep a safety fund of three months' costs before you leave a job.",
        ],
      },
      {
        heading: "Look after yourself",
        bullets: [
          "Tilt the board up so your neck stays straight. Stand up every 40 minutes",
          "Look at something far away for 20 seconds, often",
          "Open a window when you use solvents or spray fixative",
          "Take one day a week without client work, and draw something only for you",
          "A no to one order is not a no to you. If low days go on for weeks, tell someone you trust or a doctor",
        ],
      },
    ],
    practice: [
      { label: "Draw something only for you", href: "/library?q=painterly-light" },
      { label: "Next: your 90-day plan", href: "/learn/art-90-day-plan" },
    ],
  },
  {
    slug: "art-90-day-plan",
    title: "Your First 90 Days",
    summary: "Twelve weeks, a few clear tasks each, from no portfolio to paid work. Tick them off here as you go.",
    topic: "Art business",
    minutes: 3,
    short: ["A few clear tasks for each two weeks.", "Tick them off here.", "Short of time? Take two weeks more for each step."],
    sections: [
      {
        heading: "The plan",
        body: ["It needs about eight to ten hours a week. If you have less time, take two more weeks for each step. Your ticks are saved on this device."],
        tool: "plan",
      },
      {
        heading: "Five numbers to write down each month",
        table: {
          head: ["Number", "What it tells you"],
          rows: [
            ["People who asked", "Is your work being seen?"],
            ["Orders", "Do your replies, price and portfolio work?"],
            ["Money left after costs", "Is it a business yet?"],
            ["Money earned per hour", "Is the price right?"],
            ["Clients who came back or sent a friend", "Are people happy?"],
          ],
        },
        tip: "If about one in three people who ask then order, that's healthy. If nearly everyone says yes at once, your price is too low.",
      },
      {
        heading: "What's realistic",
        body: [
          "Many artists get their first few paid orders within three months, and need a year or more before art pays a full wage. Some keep a job and earn from art at weekends for good, and that is also success.",
          "Nobody can promise you an income. What you can count on is this: more practice, more people seeing it, faster replies and happier clients, every month.",
        ],
      },
    ],
    practice: [
      { label: "Lessons from working artists", href: "/learn/artists-first-sale" },
      { label: "Keep a drawing journal", href: "/journal" },
    ],
  },
];

/** The 90-day plan. Ids are saved on the device, so keep them when the wording changes. */
export const PLAN: { weeks: string; title: string; tasks: { id: string; text: string }[] }[] = [
  {
    weeks: "Weeks 1–2",
    title: "Choose and test",
    tasks: [
      { id: "pick", text: "Choose one thing to sell, one size and one medium" },
      { id: "five", text: "Draw five portraits, time each one and do the likeness test" },
      { id: "price", text: "Work out your price with the calculator and write it down" },
      { id: "look", text: "Look at ten artists who sell the same thing: price, photos, how to order" },
    ],
  },
  {
    weeks: "Weeks 3–4",
    title: "Build the proof",
    tasks: [
      { id: "three", text: "Finish three strong pieces of people you know" },
      { id: "photo", text: "Photograph everything by a window" },
      { id: "page", text: "Set up an art page and WhatsApp Business, with your introduction and prices" },
      { id: "account", text: "Open a separate account and UPI ID for art" },
    ],
  },
  {
    weeks: "Weeks 5–6",
    title: "Tell people",
    tasks: [
      { id: "fifty", text: "Send a personal message to fifty people you know" },
      { id: "nine", text: "Post nine times: the making, a person, one clear offer" },
      { id: "first", text: "Take two first orders at a one-time price, with an advance" },
      { id: "agree", text: "Use the written agreement for both" },
    ],
  },
  {
    weeks: "Weeks 7–8",
    title: "Deliver well",
    tasks: [
      { id: "steps", text: "Follow the nine steps for each order" },
      { id: "pack", text: "Pack a test parcel and send it to a friend in another area" },
      { id: "review", text: "Collect two reviews and two photos with the art" },
      { id: "record", text: "Fill in the weekly money record" },
    ],
  },
  {
    weeks: "Weeks 9–10",
    title: "Go further",
    tasks: [
      { id: "places", text: "Visit five places near you: frame shop, café, photographer, school, pet shop" },
      { id: "google", text: "Make a Google Business Profile and ask for reviews" },
      { id: "festival", text: "Plan an offer for the next festival, with a last order date" },
      { id: "ca", text: "Ask a chartered accountant about GST before sending orders out of state" },
    ],
  },
  {
    weeks: "Weeks 11–12",
    title: "Look back and raise",
    tasks: [
      { id: "numbers", text: "Write down your five numbers" },
      { id: "swap", text: "Replace your three weakest portfolio pieces" },
      { id: "raise", text: "Set your new price and the date it starts" },
      { id: "next", text: "Choose one second income to try next" },
    ],
  },
];
