function Exam({ name, label, date, score }) {
  return (
    <h4>
      {name} took the {label} exam on {date} and achieved a scored {score}
    </h4>
  );
}
export default Exam;
