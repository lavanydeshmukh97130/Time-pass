import { plotRows } from "../data";

export default function PlotsTable() {
  return (
    <section id="plots" className="section section-soft">
      <div className="container">
        <h2>Plot Size / Area Details</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Plot Size</th>
                <th>Plot Area (SQM)</th>
                <th>Area (SQFT)</th>
              </tr>
            </thead>
            <tbody>
              {plotRows.map((row) => (
                <tr key={row[0]}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">* Plot availability and dimensions may vary by block.</p>
      </div>
    </section>
  );
}
