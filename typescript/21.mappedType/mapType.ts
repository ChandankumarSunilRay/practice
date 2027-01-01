// first way but we can't put ? in everywhere
type User = {
  name: string;
  age: number
}

type UserOptional = {
  name?: string;
  age?: number
}

// maptype property
type OptionalUser = {
  [key in keyof User]?: User[key]
  // readonly[key in keyof User ]: User[key] ---- now this only readonly

}

const user: OptionalUser = {
  name: "Chandankumar"
  
}

