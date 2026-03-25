export const sortByField = (data, field, order = "asc") => {
  return [...data].sort((a, b) => {
    const valA = field === "company" ? a.company.name : a[field];
    const valB = field === "company" ? b.company.name : b[field];

    if (order === "asc") {
      return valA.localeCompare(valB);
    } else {
      return valB.localeCompare(valA);
    }
  });
};