const sessions = {};

function getSession(userId) {
  if (!sessions[userId]) {
    sessions[userId] = { messages: [] };
  }
  return sessions[userId];
}

function addMessage(userId, role, content) {
  sessions[userId].messages.push({ role, content });
}

function clearSession(userId) {
  sessions[userId] = { messages: [] };
}

module.exports = { getSession, addMessage, clearSession };