
import './App.css'

function App() {
  return (
    <>
      <h1>React Core Concept</h1>
      <Student></Student>
      <Student></Student>
      <Person></Person>
      <Language></Language>
      <Developer name="Farhan" tech="JS"></Developer>
      <Developer name="Joynal" tech="TS"></Developer>
      <Developer name="Tawhid" tech="PHP"></Developer>
      <Device name="I-Phone"  price="£1120"></Device>
      <Device name="Samsung"  price="£1050"></Device>
      <Device name="Motorola" price="£990"></Device>
      <Device name="Redmi"    price="£870"></Device>
      <Player name="Tamim" age="45"></Player>
      <Player name="Sakib" age="44"></Player>
      <Player name="Mushi" age="48"></Player>
      <Player name="Nayeem" ></Player>
      <Player ></Player>
    </>
  )
}

function Player({name = "No Player",age = 0}){
  return(
    <div className={'player'}>
      <h2>Name :{name}</h2>
      <p>Age :{age}</p>
    </div>
  )
}

function Developer(props){
  console.log(props)
  return(
    <div style={{
      fontSize:'20px',
      border:'2px solid green',
      padding:'10px',
      width:'400px',
      borderRadius:'10px',
      margin:'10px'
    }}>
      <h2>Name :{props.name}</h2>
      <p>Tech :{props.tech}</p>
    </div>
  )
}

function Device(props){
  return(
    <div className='device'>
      <h2>Name :{props.name}</h2>
      <p>Price :{props.price}</p>
    </div>
  )
}
function Student(){
  return(
    <div className='student'>
      <p>Name :Farhan Bin Azam</p>
      <p>Dept :Law</p>
    </div>
  )
}

function Person (){
  const age =25;
  const name = "react.js";
  const personStyle = {
    color : 'red',
    textAlign :'left',
    fontSize : '30px',
    marginTop :'20px',
    marginLeft :'20px',
    fontWeight :'bold',
  }
  return (
    <p style={personStyle}>This is my first react app {age} {name}</p>
  )
}

function Language(){
  const languageStyle={
    fontSize:'20px',
    fontWeight:'bold',
    textAlign:'left',
    listStyletype:'none',
    margin:'20px',
  }
  const divStyle={
    display:'flex',
    gap:'10px',
  }
  return(
    <div className='divStyle'>
      <div style={languageStyle}>
      <h2>Languages</h2>
    <ul>
      <li>TypeScript</li>
      <li>Go</li>
      <li>Next.js</li>
      <li>Vue.js</li>
    </ul>
    </div>
    <div style={languageStyle}>
      <h2>learn</h2>
      <ul>
        <li>English</li>
        <li>Bangla</li>
        <li>Arabic</li>
        <li>Spanish</li>
      </ul>
    </div>
    </div>
  )
}

function Learn(){
  return(
    <div>
      <h2>learn</h2>
      <ul>
        <li>English</li>
        <li>Bangla</li>
        <li>Arabic</li>
        <li>Spanish</li>
      </ul>
    </div>
  )
}

export default App
