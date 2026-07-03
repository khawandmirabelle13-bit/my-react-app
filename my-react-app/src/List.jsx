import PropTypes from "prop-types";
function List(props) {

   // const fruits = [
      //  { id: 1, name: "apple", calories: 95 },
      ////  { id: 2, name: "orange", calories: 45 },
      //  { id: 3, name: "banana", calories: 105 },
      //  { id: 4, name: "coconut", calories: 159 },
      //  { id: 5, name: "pineapple", calories: 37 }
   // ];

    // fruits.sort((a, b) => a.name.localeCompare(b.name)); // ALPHABETICAL
    // fruits.sort((a, b) => b.name.localeCompare(a.name)); // REVERSE ALPHABETICAL
    // fruits.sort((a, b) => a.calories - b.calories);     // NUMERIC
    // fruits.sort((a, b) => b.calories - a.calories);     // REVERSE NUMERIC
   // const calFruits = fruits.filter(fruit => fruit.calories >= 100);
     
   const itemsList = props.items
   const category = props.category
   
   
   const listItems = itemsList.map(fruit =>


        <li key={fruit.id}>
            {fruit.name} &nbsp;
            <b>{fruit.calories}</b>
        </li>
    );

    return (<><h2 className="list_category">{category}</h2>
    <ol className="list-items">{listItems}</ol></>);
}
List.propTypes = {
    items: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        calories: PropTypes.number.isRequired
    })).isRequired,
    category: PropTypes.string
};
List.defaultProps = {
    items: [],
    category: "Category"
};


export default List;