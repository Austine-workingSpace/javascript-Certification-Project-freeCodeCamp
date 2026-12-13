// Initialize poll as a new Map
const poll = new Map();

// Add an option to the poll
function addOption(option) {
  if (!option || option.trim() === "") {
    return "Option cannot be empty.";
  }

  if (!poll.has(option)) {
    poll.set(option, new Set());
    return `Option "${option}" added to the poll.`;
  }

  return `Option "${option}" already exists.`;
}

// Record a vote if the option exists and the voter hasn't voted for it yet
function vote(option, voterId) {
  if (!poll.has(option)) {
    return `Option "${option}" does not exist.`;
  }

  const voters = poll.get(option);

  if (voters.has(voterId)) {
    return `Voter ${voterId} has already voted for "${option}".`;
  }

  voters.add(voterId);
  return `Voter ${voterId} voted for "${option}".`;
}

// Display formatted poll results
function displayResults() {
  let output = "Poll Results:";

  for (const [option, voters] of poll.entries()) {
    output += `\n${option}: ${voters.size} votes`;
  }

  return output;
}

// Add at least three options
addOption("Turkey");
addOption("Morocco");
addOption("Japan");

//Cast at least three votes
vote("Turkey", "voter1");
vote("Turkey", "voter2");
vote("Morocco", "voter1");
vote("Japan", "voter3");

console.log(displayResults());