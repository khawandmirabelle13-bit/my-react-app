import ComponentsB from './ComponentsB.jsx'
function ComponentsA() {
  return (
    <div  className="component">
      <h1>Component A</h1>
      <ComponentsB />
    </div>
  );
}export default ComponentsA;