import React, { useState } from "react";
import axios from "axios";
import "./GithubFinder.css";

export default function GithubFinder() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!username.trim()) return;
    try {
      const res = await axios.get(`https://api.github.com/users/${username}`);
      setUserData(res.data);
      setError("");

      const reposRes = await axios.get(
        `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
      );
      setRepos(reposRes.data);
    } catch (err) {
      setUserData(null);
      setRepos([]);
      setError("User not found");
    }
  };

  return (
    <div className="github-container">
      <h2>GitHub User Finder</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {userData && (
        <div className="github-card">
          <img src={userData.avatar_url} alt={userData.login} />
          <h3>{userData.name || userData.login}</h3>
          <div className="stats">
            <p><b>Followers:</b> {userData.followers}</p>
            <p><b>Following:</b> {userData.following}</p>
            <p><b>Public Repos:</b> {userData.public_repos}</p>
          </div>
          <a href={userData.html_url} target="_blank" rel="noopener noreferrer">
            <button>View Profile</button>
          </a>

          {repos.length > 0 && (
            <div className="recent-repos">
              <h4>Recent Repos:</h4>
              <ul>
                {repos.map((repo) => (
                  <li key={repo.id}>
                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                      {repo.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
