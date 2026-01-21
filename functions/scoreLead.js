module.exports = function scoreLead(lead) {
  let score = 0;

  if (lead.budget) score += 30;
  if (lead.timeline === 'urgent') score += 30;
  if (lead.company_size > 50) score += 20;
  if (lead.message && lead.message.length > 50) score += 20;

  return Math.min(score, 100);
};
