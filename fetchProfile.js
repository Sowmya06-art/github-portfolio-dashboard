async function getProfile(username) {
  const response = await fetch(`https://api.github.com/users/${username}`);
  const data = await response.json();
  console.log(data.name);
  console.log(data.public_repos);
}

getProfile("octocat");
