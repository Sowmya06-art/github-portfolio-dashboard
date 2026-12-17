require("dotenv").config();

async function getProfile(username) {
  const response = await fetch(`https://api.github.com/users/${username}`, {
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    },
  });

  const rate_limit = response.headers.get("x-ratelimit-limit");
  console.log(rate_limit);
  const remaining_rate_limit = response.headers.get("x-ratelimit-remaining");
  console.log(remaining_rate_limit);
  const data = await response.json();
  console.log(data.name);
  console.log(data.public_repos);
}

// getProfile("octocat");

async function getRepos(username) {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
    },
  );

  const repos = await response.json();
  let withoutTopics = 0;
  let withoutDescription = 0;
  let withoutHomepage = 0;
  let withFork = 0;
  for (const repo of repos) {
    // console.log("name: ", repo.name);
    // console.log("description: ", repo.description);
    // console.log("topics: ", repo.topics);
    // console.log("pushed_at: ", repo.pushed_at);
    // console.log("homepage: ", repo.homepage);
    // console.log("fork: ", repo.fork);
    // console.log("----------");

    if (!repo.topics.length) {
      withoutTopics++;
      console.log("no topics:", repo.name);
    }
    if (!repo.description) {
      withoutDescription++;
      console.log("no description:", repo.name);
    }
    if (!repo.homepage) {
      withoutHomepage++;
      console.log("no homepage:", repo.name);
    }
    if (repo.fork) {
      withFork++;
      console.log("fork:", repo.fork ? repo.name : "");
    }
  }

  console.log(
    `withoutTopics: ${withoutTopics} withoutDescription: ${withoutDescription} withoutHomepage: ${withoutHomepage} withFork: ${withFork}`,
  );
}

getRepos("Sowmya06-art");

// console.log("Boolean value: ", Boolean(process.env.GITHUB_TOKEN));
