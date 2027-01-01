type KeywordRule = {
  keyword: string;
  score: number;
};

const positiveKeywords: KeywordRule[] = [
  { keyword: "next.js", score: 12 },
  { keyword: "react", score: 10 },
  { keyword: "typescript", score: 10 },
  { keyword: "javascript", score: 9 },
  { keyword: "python", score: 9 },

  { keyword: "artificial intelligence", score: 8 },
  { keyword: "large language model", score: 9 },
  { keyword: "llm", score: 9 },
  { keyword: "machine learning", score: 8 },
  { keyword: "ai coding", score: 12 },
  { keyword: "ai developer tools", score: 12 },
  { keyword: "ai coding assistant", score: 12 },
  { keyword: "ai model", score: 5 },
  { keyword: "ai", score: 5 },

  { keyword: "github", score: 8 },
  { keyword: "open source", score: 7 },
  { keyword: "npm", score: 8 },
  { keyword: "developer tools", score: 9 },
  { keyword: "programming", score: 7 },
  { keyword: "software development", score: 8 },
  { keyword: "developer", score: 6 },
  { keyword: "software", score: 5 },
  { keyword: "code", score: 4 },
  { keyword: "database", score: 7 },
  { keyword: "framework", score: 7 },
  { keyword: "api", score: 6 },

  { keyword: "security vulnerability", score: 12 },
  { keyword: "vulnerability", score: 9 },
  { keyword: "cybersecurity", score: 7 },
  { keyword: "cve", score: 10 },
  { keyword: "exploit", score: 8 },

  { keyword: "release", score: 6 },
  { keyword: "launch", score: 5 },
  { keyword: "new version", score: 6 },
  { keyword: "update", score: 3 },
  { keyword: "announces", score: 3 },
];

const negativeKeywords: KeywordRule[] = [
  { keyword: "you won't believe", score: 8 },
  { keyword: "shocking", score: 5 },
  { keyword: "this changes everything", score: 6 },
  { keyword: "what happens next", score: 4 },
  { keyword: "must see", score: 5 },
];

function matchesKeyword(title: string, keyword: string) {
  if (keyword === "ai") {
    return /\bai\b/.test(title);
  }

  if (keyword === "llm") {
    return /\bllm\b/.test(title);
  }

  return title.includes(keyword);
}

function getKeyWordMatches(
  title: string,
  keywords: KeywordRule[],
): KeywordRule[] {
  const matches = keywords.filter((item) => 
  matchesKeyword(title, item.keyword),
  );

  return matches.filter((item) => {
    const isCoveredByLongerKeyword = matches.some(
      (other) =>
        other.keyword.length > item.keyword.length &&
        other.keyword.includes(item.keyword),
    )
  });
}

export function isDevNews(title: string) {
  const t = title.toLowerCase();

  const developmentKeywords = [
    "artificial intelligence",
    "developer",
    "software",
    "programming",
    "code",
    "security",
    "github",
    "open source",
    "javascript",
    "typescript",
    "python",
    "react",
    "next.js",
    "security vulnerability",
    "cybersecurity",
    "software security",
    "cve-",
    "npm package",
    "developer tools",
    "dev tools",
    "api",
    "framework",
    "database",
  ];

  return (
    /\bai\b/.test(t) ||
    developmentKeywords.some((keyword) => t.includes(keyword))
  );
}

export function isExcludedNews(title: string) {
  const t = title.toLowerCase();

  return (
    t.includes("celebrity") || t.includes("sports") || t.includes("football")
  );
}

export function scoreNews(title: string) {
  const t = title.toLowerCase();

  let score = 0;

  for (const item of positiveKeywords) {
    if (matchesKeyword(t, item.keyword)) {
      score += item.score;
    }
  }

  for (const item of negativeKeywords) {
    if (matchesKeyword(t, item.keyword)) {
      score -= item.score;
    }
  }

  return score;
}

export function explainNewsScore(title: string) {
  const t = title.toLowerCase();

  const matches: {
    keyword: string;
    score: number;
  }[] = [];

  for (const item of positiveKeywords) {
    if (matchesKeyword(t, item.keyword)) {
      matches.push({
        keyword: item.keyword,
        score: item.score,
      });
    }
  }

  for (const item of negativeKeywords) {
    if (matchesKeyword(t, item.keyword)) {
      matches.push({
        keyword: item.keyword,
        score: -item.score,
      });
    }
  }

  return {
    title,
    score: scoreNews(title),
    matches,
  };
}
