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

getProfile("octocat");

// console.log("Boolean value: ", Boolean(process.env.GITHUB_TOKEN));
