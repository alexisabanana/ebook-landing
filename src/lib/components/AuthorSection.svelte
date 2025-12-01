<script>
  import authorpic from "$assets/profile_pic.jpg";
  import Button from "./Button.svelte";
</script>

<section class="landing-section">
  <h2 class="mb-l">About the Author</h2>
  <div class="author-container">
    <div class="author-text">
      <h3 class="mb-s">Alex McQuire</h3>
      <p class="mb-xs">
        Alex McQuire is a seasoned expat who has successfully navigated the
        challenges of moving abroad. With years of experience living in Spain,
        Alex has firsthand knowledge of the cultural nuances, legal
        requirements, and practical tips that can make or break an international
        move. Passionate about helping others avoid the pitfalls he encountered,
        Alex has compiled his insights into this comprehensive e-book to guide
        aspiring expats on their journey.
      </p>
      <p>
        When he's not writing or advising on expat matters, Alex enjoys
        exploring the beautiful landscapes of Spain, indulging in local cuisine,
        and connecting with fellow expats to share experiences and tips.
      </p>
      <div>
        <Button>Purchase this E-Book</Button>
      </div>
    </div>
    <img src={authorpic} alt="Alex McQuire" />
  </div>
</section>

<style>
  .author-container {
    display: flex;
    justify-content: space-between;
  }

  .author-container img {
    width: 40%;
    border: 6px solid black;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
  }

  .author-text {
    width: 55%;
  }
</style>
