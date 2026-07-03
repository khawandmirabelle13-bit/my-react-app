import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx'
import Card from './Card.jsx'
import Button from './Button/Button.jsx'
import Students from './Students.jsx'
import UserGreeting from './UserGreeting.jsx'
import List from './List.jsx'
import Button1 from './Button1.jsx'
import ProfilePicture from './ProfilePicture.jsx'
import Mycomponents from './Mycomponents.jsx'
import Counter from './Counter.jsx'
import Onchange from './Onchange.jsx'
import Updateobject from './Updateobject.jsx'
import Updatearray from './Updatearray.jsx'
import Updatearray2 from './Updatearray2.jsx'
import Todolist from './Todolist.jsx'
import Useeffect from './Useeffect.jsx'
import ComponentsA from './ComponentA.jsx'

function App() {
  const fruits = [
       { id: 1, name: "apple", calories: 95 },
        { id: 2, name: "orange", calories: 45 },
       { id: 3, name: "banana", calories: 105 },
       { id: 4, name: "coconut", calories: 159 },
     { id: 5, name: "pineapple", calories: 37 }
   ];

    const vegetables = [
       { id: 1, name: "potatos", calories: 110 },
        { id: 2, name: "celery", calories: 15 },
       { id: 3, name: "carrots", calories: 25 },
       { id: 4, name: "corn", calories: 63 },
     { id: 5, name: "brocolli", calories: 50 }
   ];
  return (
    <div>
      <Header />
      <Card />
      <Button />

      <Students name="Spongebob" age={30} isStudent={true} />
      <Students name="Patrick" age={35} isStudent={false} />
      <Students name="Sandy" age={28} isStudent={true} />
      <Students name="Squidward" age={40} isStudent={false} />

      <UserGreeting isLoggedIn={false} username="John" />
{fruits.length > 0 ? <List items={fruits} category="Fruits" /> : null}

{vegetables.length > 0 ? <List items={vegetables} category="Vegetables" /> : null}
      <Food />
      <Footer />
      <Button1 />
      <ProfilePicture />
      <Mycomponents />
      <Counter />
      <Onchange />
      <Updateobject />
      <Updatearray />
      <Updatearray2/>
      <Todolist/>
      <Useeffect/>
      <ComponentsA/>
       
    </div>
  )
}

export default App  