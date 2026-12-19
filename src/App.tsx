import { useState } from 'react'
import { Button } from './components/Button'

function App() {

  return (
    <>
      <h1>Tracker App</h1>
      <Button variant="primary" size="md" loading={false}>
        Submit
      </Button>
    </>
  )
}

export default App
