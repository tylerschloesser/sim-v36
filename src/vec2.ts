import invariant from 'tiny-invariant'

export interface SimpleVec2 {
  x: number
  y: number
}

export class Vec2 {
  readonly x: number
  readonly y: number
  constructor(v: SimpleVec2)
  constructor(x: number, y?: number)
  constructor(x: number | SimpleVec2, y?: number) {
    if (typeof x === 'object') {
      this.x = x.x
      this.y = x.y
    } else {
      this.x = x
      this.y = y ?? x
    }
    invariant(!Number.isNaN(this.x))
    invariant(!Number.isNaN(this.y))
  }

  isEqual(other: Vec2): boolean {
    if (this === other) {
      return true
    }
    return this.x === other.x && this.y === other.y
  }

  add(other: Vec2 | SimpleVec2 | number): Vec2 {
    if (typeof other === 'number') {
      return new Vec2(this.x + other, this.y + other)
    }
    return new Vec2(this.x + other.x, this.y + other.y)
  }

  sub(other: Vec2 | SimpleVec2 | number): Vec2 {
    if (typeof other === 'number') {
      return new Vec2(this.x - other, this.y - other)
    }
    return new Vec2(this.x - other.x, this.y - other.y)
  }

  mul(scalar: number): Vec2 {
    return new Vec2(this.x * scalar, this.y * scalar)
  }

  div(scalar: number): Vec2 {
    return new Vec2(this.x / scalar, this.y / scalar)
  }

  rotate(angleRad: number): Vec2 {
    const cos = Math.cos(angleRad)
    const sin = Math.sin(angleRad)
    return new Vec2(
      this.x * cos - this.y * sin,
      this.x * sin + this.y * cos,
    )
  }

  length(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y)
  }

  map(fn: (value: number) => number): Vec2 {
    return new Vec2(fn(this.x), fn(this.y))
  }

  mapY(fn: (value: number) => number): Vec2 {
    return new Vec2(this.x, fn(this.y))
  }

  normalize(): Vec2 {
    const len = this.length()
    if (len === 0) {
      return Vec2.ZERO
    }
    return new Vec2(this.x / len, this.y / len)
  }

  isNonZero() {
    return this.x !== 0 && this.y !== 0
  }

  static fromElementTopLeft(
    element: HTMLElement | null,
  ): Vec2 {
    if (!element) {
      return Vec2.ZERO
    }
    const rect = element.getBoundingClientRect()
    return new Vec2(rect.left, rect.top)
  }

  static ZERO = new Vec2(0, 0)
}
