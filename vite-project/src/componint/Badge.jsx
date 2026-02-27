function Badge({ name, label, value }) {
  return (
    <h4>
      {name} enrolled in a {label} {value} in this month.
    </h4>
  );
}
export default Badge;
