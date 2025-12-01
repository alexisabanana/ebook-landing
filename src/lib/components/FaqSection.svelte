<script>
  import { FaqItem, Button } from "$components";

  const faq = [
    {
      question: "What is included in the e-book?",
      answer: `Included in this e-book is a guide to eating like a local, getting around like a local, and enjoying all the sights have to offer. Inside you'll find curated dining recommendations, from street-food stalls to neighborhood taverns, with signature dishes to try, typical price ranges, and simple phrases to help you order like a regular. The transport section covers the fastest and most affordable ways to move around — transit passes, bike and scooter rentals, walking routes, and tips for avoiding peak-hour crowds and confusing transfers. Finally, practical sightseeing advice lays out suggested day-by-day itineraries, off-the-beaten-path gems, best times for photos and smaller crowds, plus booking tips to save time and money.`,
    },
    {
      question: "How do I purchase the e-book?",
      answer:
        "You can purchase the e-book directly from our website by clicking the 'Buy Now' button. This will take you to a secure checkout page where you can complete your purchase using various payment methods.",
    },
    {
      question: "Is there a refund policy?",
      answer:
        "Yes, we offer a 30-day money-back guarantee. If you're not satisfied with the e-book for any reason, simply contact our support team within 30 days of your purchase for a full refund.",
    },
    {
      question: "Can I access the e-book on multiple devices?",
      answer:
        "Absolutely! Once you purchase the e-book, you will receive a download link that allows you to access it on any device, including your computer, tablet, or smartphone.",
    },
    {
      question: "Are there any updates to the e-book?",
      answer:
        "Yes, we periodically update the e-book to ensure that the information remains current and relevant. As a purchaser, you will receive free updates whenever a new edition is released.",
    },
    {
      question: "Can I eat the e-book?",
      answer:
        "No, the e-book is a digital product and is not edible. However, it does contain plenty of delicious food recommendations for you to try in your new location!",
    },
  ];

  let questionCurrentlyOpen = $state(-1);
  function onclick(index) {
    if (questionCurrentlyOpen === index) {
      questionCurrentlyOpen = -1;
    } else {
      questionCurrentlyOpen = index;
    }
  }
</script>

<section class="landing-section">
  <h2 class="mb-l">Frequently Asked Questions</h2>
  <div class="faq-container">
    {#each faq as faq, index}
      <FaqItem
        {faq}
        isExpanded={index === questionCurrentlyOpen}
        onclick={() => onclick(index)}
      />
    {/each}
  </div>
  <div class="additional-info mt-m">
    <Button class="mt-s">Buy now</Button>
    <p class="mt-s">Any other questions?</p>
    <a href="https://x.com/alexisabanana">
      <p>
        Reach out on X (twitter)
        <svg
          viewBox="0 0 1200 1227"
          xmlns="http://www.w3.org/2000/svg"
          role="none"
          class="u01b__icon-home"
          width="16"
          height="16"
        >
          <path
            d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"
          ></path>
        </svg>
      </p></a
    >
  </div>
</section>

<style>
  .additional-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    color: gray;
  }

  a {
    text-decoration: underline;
  }
</style>
