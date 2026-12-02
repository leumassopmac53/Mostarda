import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import Mostarda from '@core/domain/entities/Mostarda.ts'
import { DomainError } from '@errors/DomainError.ts'

export default function propertiesNotExist(pet_valid: any): void {
  it('property myName not exist', () => {
    assert.throws(() => {
      const pet = { ...pet_valid }
      delete pet.myName

      new Mostarda(pet)
    }, (err: any) => {
      assert.equal(err.message, 'falta a propriedade myName')
      return true
    })
  })

  it('property width not exist', () => {
    assert.throws(() => {
      const pet = { ...pet_valid }
      delete pet.width

      new Mostarda(pet)
    }, (err: any) => {
      assert.equal(err.message, 'falta a propriedade width')
      return true
    })
  })

  it('property height not exist', () => {
    assert.throws(() => {
      const pet = { ...pet_valid }
      delete pet.height

      new Mostarda(pet)
    }, (err: any) => {
      assert.equal(err.message, 'falta a propriedade height')
      return true
    })
  })

  it('property state not exist', () => {
    assert.throws(() => {
      const pet = { ...pet_valid }
      delete pet.state

      new Mostarda(pet)
    }, (err: any) => {
      assert.equal(err.message, 'falta a propriedade state')
      return true
    })
  })

  it('property happiness not exist', () => {
    assert.throws(() => {
      const pet = { ...pet_valid }
      delete pet.happiness

      new Mostarda(pet)
    }, (err: any) => {
      assert.equal(err.message, 'falta a propriedade happiness')
      return true
    })
  })

  it('property satiety not exist', () => {
    assert.throws(() => {
      const pet = { ...pet_valid }
      delete pet.satiety

      new Mostarda(pet)
    }, (err: any) => {
      assert.equal(err.message, 'falta a propriedade satiety')
      return true
    })
  })

  it('property energy not exist', () => {
    assert.throws(() => {
      const pet = { ...pet_valid }
      delete pet.energy

      new Mostarda(pet)
    }, (err: any) => {
      assert.equal(err.message, 'falta a propriedade energy')
      return true
    })
  })
}