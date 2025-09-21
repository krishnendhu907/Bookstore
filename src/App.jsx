
// App.jsx
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram } from '@fortawesome/free-brands-svg-icons'
import './App.css'
import Button from 'react-bootstrap/Button';


function App() {
  return (
    <>
      <FontAwesomeIcon icon={faInstagram} /> bookstore
         <Button variant="primary">Primary</Button>
    </>
  )
}

export default App