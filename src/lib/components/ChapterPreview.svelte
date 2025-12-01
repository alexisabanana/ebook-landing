<script>
  const chapters = [
    {
      number: 1,
      title: "Planning your move",
      strapline: "Understanding Visas and immgration",
      description:
        "Learn about the different types of visas available, the application process, and important timelines to keep in mind. This chapter will help you navigate the often complex world of immigration so you can make informed decisions about your move.",
    },
    {
      number: 2,
      title: "Finding a place to live",
      strapline: "Navigating the housing market",
      description:
        "Discover tips and strategies for finding the perfect home in your new country. From understanding rental agreements to exploring different neighborhoods, this chapter will guide you through the process of securing comfortable and affordable housing.",
    },
    {
      number: 3,
      title: "Settling in and adapting",
      strapline: "Making your new house a home",
      description:
        "Get practical advice on settling into your new environment, including setting up utilities, registering with local authorities, and integrating into the community. This chapter will help you feel at home and make the most of your new life abroad.",
    },
    {
      number: 4,
      title: "Working and building a career",
      strapline: "Finding job opportunities abroad",
      description:
        "Learn how to navigate the job market in your new country, including tips on job searching, networking, and understanding work culture. This chapter will provide you with the tools you need to build a successful career abroad.",
    },
  ];

  let selectedChapterNumber = $state(1);
  let selectedChapter = $derived(
    chapters.find((chapter) => chapter.number === selectedChapterNumber)
  );

  function selectChapter(chapter) {
    selectedChapterNumber = chapter.number;
  }
</script>

<section class="landing-section" default-margin>
  <h2 class="mb-l">What you're getting</h2>
  <div class="chapter-container">
    <ul>
      {#each chapters as chapter}
        <li>
          <button
            class="chapter-title"
            class:selected-chapter-title={selectedChapterNumber ===
              chapter.number}
            aria-controls={"chapter-${chapter.number}-info"}
            aria-expanded={selectedChapterNumber === chapter.number}
            onclick={() => selectChapter(chapter)}
          >
            <h3>Chapter {chapter.number}: {chapter.title}</h3>
          </button>
        </li>
      {/each}
    </ul>
    <div class="chapter-info">
      <h3 class="chapter-strapline" italic mb-s>
        {selectedChapter.strapline}
      </h3>
      <p>
        {selectedChapter.description}
      </p>
    </div>
  </div>
</section>

<style>
  .chapter-container {
    display: flex;
    justify-content: space-between;
  }

  .chapter-container ul {
    width: 40%;
  }

  .chapter-info {
    width: 55%;
  }

  .chapter-title {
    border-bottom: 1px solid grey;
    width: 100%;
    display: block;
    padding: 12px;
    text-align: left;
  }

  .selected-chapter-title {
    background-color: black;
    border: none;
    color: white;
    box-shadow:
      0 4px 6px rgba(0, 0, 0, 0.1),
      0 1px 3px rgba(0, 0, 0, 0.08);
  }
</style>
