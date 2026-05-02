import React, { useEffect, useState } from 'react';
import axios from 'axios';

const EmployeeReport = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/test-emp')
      .then(res => setEmployees(res.data.data))
      .catch(err => console.error("Data load nahi ho saka", err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Employee List (Oracle 10g Data)</h2>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead style={{ background: '#ecf0f1' }}>
          <tr>
            <th>EMP NO</th>
            <th>NAME</th>
            <th>SALARY</th>
            <th>DEPT NO</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, index) => (
            <tr key={index}>
              <td>{emp.EMPNO}</td>
              <td>{emp.ENAME}</td>
              <td>{emp.SAL}</td>
              <td>{emp.DEPTNO}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeReport;