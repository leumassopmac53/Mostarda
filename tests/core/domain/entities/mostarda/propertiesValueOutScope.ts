import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import Mostarda from '@core/domain/entities/Mostarda.ts'
import { DomainError } from '@errors/DomainError.ts'

export default function propertiesValueOutScope(pet_valid: any): void {
  it('state value out scope', () => {
    assert.throws(() => {
      new Mostarda({ ...pet_valid, state: 'down' })
    }, (err: any) => {
      assert.equal(err.name, 'DomainError')
      assert.equal(err.message, 'valor do state fora do escopo')
      return true
    })
  })

  it('width value out scope', () => {
    assert.throws(() => {
      new Mostarda({ ...pet_valid, width: 0 })
    }, (err: any) => {
      assert.equal(err.name, 'DomainError')
      assert.equal(err.message, 'valor do width fora do escopo')
      return true
    })
  })

  it('height value out scope', () => {
    assert.throws(() => {
      new Mostarda({ ...pet_valid, height: 0 })
    }, (err: any) => {
      assert.equal(err.name, 'DomainError')
      assert.equal(err.message, 'valor do height fora do escopo')
      return true
    })
  })
}