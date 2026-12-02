import assert from 'node:assert/strict'
import { it } from 'node:test'
import Mostarda from '@core/domain/entities/Mostarda.ts'

export default function (pet_valid: any): void {
  it('property myName: type invalid', () => {
    const types: (boolean | number)[] = [false, 65]

    for (const t of types) {
      assert.throws(() => {
        new Mostarda({ ...pet_valid, myName: t } as any)
      }, (err: any) => {
        assert.equal(err.message, 'tipo do myName inválido')
        return true
      })
    }
  })

  it('property width: type invalid', () => {
    const types: (boolean | string)[] = [false, '64']

    for (const t of types) {
      assert.throws(() => {
        new Mostarda({ ...pet_valid, width: t } as any)
      }, (err: any) => {
        assert.equal(err.message, 'tipo do width inválido')
        return true
      })
    }
  })

  it('property height: type invalid', () => {
    const types: (boolean | string)[] = [false, '64']

    for (const t of types) {
      assert.throws(() => {
        new Mostarda({ ...pet_valid, height: t } as any)
      }, (err: any) => {
        assert.equal(err.message, 'tipo do height inválido')
        return true
      })
    }
  })

  it('property state: type invalid', () => {
    const types: (boolean | number)[] = [false, 65]

    for (const t of types) {
      assert.throws(() => {
        new Mostarda({ ...pet_valid, state: t } as any)
      }, (err: any) => {
        assert.equal(err.message, 'tipo do state inválido')
        return true
      })
    }
  })

  it('property happiness: type invalid', () => {
    const types: (boolean | string)[] = [false, '50']

    for (const t of types) {
      assert.throws(() => {
        new Mostarda({ ...pet_valid, happiness: t } as any)
      }, (err: any) => {
        assert.equal(err.message, 'tipo do happiness inválido')
        return true
      })
    }
  })

  it('property satiety: type invalid', () => {
    const types: (boolean | string)[] = [false, '50']

    for (const t of types) {
      assert.throws(() => {
        new Mostarda({ ...pet_valid, satiety: t } as any)
      }, (err: any) => {
        assert.equal(err.message, 'tipo do satiety inválido')
        return true
      })
    }
  })

  it('property energy: type invalid', () => {
    const types: (boolean | string)[] = [false, '50']

    for (const t of types) {
      assert.throws(() => {
        new Mostarda({ ...pet_valid, energy: t } as any)
      }, (err: any) => {
        assert.equal(err.message, 'tipo do energy inválido')
        return true
      })
    }
  })
}