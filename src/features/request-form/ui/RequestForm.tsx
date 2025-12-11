import React, { useState } from 'react'
import { Input } from '../../../shared/ui/Input'
import { Textarea } from '../../../shared/ui/Textarea'
import { CATEGORIES } from '../../../entities/request/types'
import { validateTitle, validateDescription } from '../model/validators'
import { Button } from '../../../shared/ui/Button'

export const RequestForm = ({ initial, onSubmit }) => {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [category, setCategory] = useState(initial?.category ?? CATEGORIES[0])

  const [errors, setErrors] = useState({})

  const handle = (e) => {
    e.preventDefault()
    const te = validateTitle(title)
    const de = validateDescription(description)
    setErrors({ title: te, description: de })
    if (te || de) return
    onSubmit({ title: title.trim(), description: description.trim(), category })
  }

  return (
    <form onSubmit={handle}>
      <Input label="Title" value={title} onChange={e => setTitle(e.target.value)} error={errors.title} />
      <Textarea label="Description" value={description} onChange={e => setDescription(e.target.value)} error={errors.description} />
      <label style={{ display: 'block', marginBottom: 8 }}>
        Category
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ display: 'block', marginTop: 6 }}>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <Button type="submit">Create request</Button>
    </form>
  )
}
