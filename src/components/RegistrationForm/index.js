// Write your JS code here
import {Component} from 'react'

import './index.css'

class RegistrationForm extends Component {
  state = {
    username: '',
    lastname: '',
    isSubmit: false,
    isFirst: false,
    isLast: false,
  }

  onBlurLast = () => {
    const isValidLast = this.validLastName()

    this.setState({isLast: !isValidLast})
  }

  onBlurFirst = () => {
    const isValidFirst = this.validFirstName()

    this.setState({isFirst: !isValidFirst})
  }

  onChangeFirstName = event => {
    this.setState({username: event.target.value})
  }

  onChangeLastName = event => {
    this.setState({lastname: event.target.value})
  }

  renderLastName = () => {
    const {lastname, isLast} = this.state
    const className = isLast
      ? 'name-input-field error-field'
      : 'name-input-field'

    return (
      <div className="con12">
        <label className="label" htmlFor="last">
          LAST NAME
        </label>
        <input
          className={className}
          id="last"
          value={lastname}
          onChange={this.onChangeLastName}
          placeholder="Last name"
          onBlur={this.onBlurLast}
        />
      </div>
    )
  }

  renderFirstName = () => {
    const {username, isFirst} = this.state
    const className = isFirst
      ? 'name-input-field error-field'
      : 'name-input-field'

    return (
      <div className="con12">
        <label htmlFor="first" className="label">
          FIRST NAME
        </label>
        <input
          type="text"
          value={username}
          onChange={this.onChangeFirstName}
          className={className}
          id="first"
          placeholder="First name"
          onBlur={this.onBlurFirst}
        />
      </div>
    )
  }

  validFirstName = () => {
    const {username} = this.state

    return username !== ''
  }

  validLastName = () => {
    const {lastname} = this.state

    return lastname !== ''
  }

  onSubmitForm = event => {
    event.preventDefault()
    const validFirstNamee = this.validFirstName()
    const validLastNamee = this.validLastName()

    if (validFirstNamee && validLastNamee) {
      this.setState({isSubmit: true})
    } else {
      this.setState({
        isSubmit: false,
        isFirst: !validFirstNamee,
        isLast: !validLastNamee,
      })
    }
  }

  formPage = () => {
    const {isFirst, isLast} = this.state

    return (
      <form onSubmit={this.onSubmitForm} className="form">
        {this.renderFirstName()}
        {isFirst && <p className="p1">Required</p>}
        {this.renderLastName()}
        {isLast && <p className="p1">Required</p>}
        <button type="submit" className="but">
          Submit
        </button>
      </form>
    )
  }

  resetForm = () => {
    this.setState(e => ({isSubmit: !e.isSubmit, username: '', lastname: ''}))
  }

  successPage = () => (
    <>
      <img
        src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
        alt="success"
        className="success-image"
      />
      <p className="para">Submitted Successfully</p>
      <button type="button" onClick={this.resetForm} className="but">
        Submit Another Response
      </button>
    </>
  )

  render() {
    const {isSubmit} = this.state
    return (
      <div className="con">
        <h1 className="head">Registration</h1>
        <div className="con1">
          {isSubmit ? this.successPage() : this.formPage()}
        </div>
      </div>
    )
  }
}

export default RegistrationForm
