import { Type, type Static } from '@sinclair/typebox';
import { TypeCompiler } from '@sinclair/typebox/compiler';

// Define a schema with optional and nullable properties
const ProfileSchema = Type.Object({
  username: Type.String(),
  displayName: Type.Optional(Type.String()),
  bio: Type.Union([Type.String(), Type.Null()]), // nullable string
  website: Type.Union([Type.String(), Type.Null()]), // another nullable string
  age: Type.Optional(Type.Number())
});

// Extract the TypeScript type - just like you learned earlier
type Profile = typeof ProfileSchema.static;

// Create a valid profile using optional/nullable fields
const profile: Profile = {
  username: 'johndoe',
  // displayName is optional, so we can omit it
  bio: null, // bio can be null
  website: 'https://example.com'
  // age is optional, so we can omit it
};

// Compile and validate - the same pattern we've been using
const validator = TypeCompiler.Compile(ProfileSchema);
console.log('Valid profile:', validator.Check(profile));

const T = Type.Object({                              // const T = {
  x: Type.Number(),                                  //   type: 'object',
  y: Type.Number(),                                  //   required: ['x', 'y', 'z'],
  z: Type.Number()                                   //   properties: {
});

type T = Static<typeof T>;

const to : T = {
    x: 4,
    y: 4,
    z: 5,
};

console.log(to);
