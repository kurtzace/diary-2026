 
 ## TODO
 TanStack Query/Table, React Hook Form, Zod, Radix UI, Tailwind CSS.


 # Learn React with TypeScript
 Carl Rippon oreilly

https://github.com/PacktPublishing/Learn-React-with-TypeScript-Third-Edition/tree/main/.  

`npm create vite@latest` or `npm create vite@latest alert -- --template react-ts`
 `eslint: probe`: ts/tsreact,'react/prop-typesf 'off


`npm i -D eslint-config-prettier`


```
createRoot(d...getElementById('root’)).render(
  <StrictMode>
    <App />
```


Profiler developer tool

typescriptlang.org/play/ 

## ts
`isCharacter(  character: any ): character is { name: string }`


type Product = { name: string; unitPrice?: number };


type DiscountedProduct = Product & { discount: number }

type Level = “H” | “M”

type Purchase = (quantity: number) => void;

[tsconfig.json](https://github.com/PacktPublishing/Learn-React-with-TypeScript-Third-Edition/blob/main/Chapter02/using-the-typescript-compiler/tsconfig.json)

```
import { useState, type ReactNode } from 'react’;
type Props = {
  type?: string;
  children: ReactNode;

export function Alert({
  type = “information”,
  ...
}: Props) {

    const [visible, setVisible] = useState<boolean>();//useState(true);
```

## React Hooks

```
useEffect(() => {
         ...
         return ()=>....)
    }, [search]);


useEffect(() => {
    async function getThePerson() {
         const person = await getPerson();
         ...
    }
    getThePerson();
}, []);
```

not in fuc, not in condition, not in class



### reducer
```
type State = {
    name: string | undefined;...
const [state, dispatch] = useReducer(
    reducer,
    initialState,
); //useReducer<Reducer<State, Action>>
dispatch({ type: 'add’, amount: 2 });


function reducer(state: State, action: Action): State {
    switch (action.type) {
         case 'add’:
              return { 
                   ...state, 
                   my: ...

```


### ref

useRef: variable doesn’t lose its value when a component re-renders. `const ref = useRef<Ref>(initialValue);ref.current`

or

`<input ref={inputRef} type=”text” /> then  const inputRef = useRef<HTMLInputElement>(null);`

### computation expensive - useMemo

`memoizedValue = useMemo<number>( () => expensiveCalculation(a),  [a] );`

### memo func - useCallback

 const memoizedValue = useCallback<() => void>(
    () => someFunction (),
    []
);

above: no unnecessary rerender of children


 memo function can be applied as follows to ChildComponent to prevent unnecessary re-renders:

 export const ChildComponent = memo(() => {


 React’s developer tools. Make sure the Highlight updates when components render.

 ### other
 useId Hook generates unique IDs

 useTransition Hook enables state transitions to not block the UI

 `const [isPending, startTransition] = useTransition();`

```
startTransition(() => {
                          setList(
```


 `const deferredQuery = useDeferredValue(query);`

 | Aspect | `useTransition` | `useDeferredValue` |
| :--- | :--- | :--- |
| **Target** | State update | Value |
| **Control** | You decide which update to defer | You pass a value; React defers it automatically |
| **Use case** | You trigger the update (e.g., `setState`) | You receive the value (e.g., from props) |
| **Output** | `[isPending, startTransition]` | Deferred value |
| **Typical scenario** | Search input with local state update | Search input with value from parent |

## Css
`import './index.css'`

className

```
.container {
  display: inline-flex;
  flex-direction: column;
  text-align: left;
```

there is no scoping


### CSS modules

`import styles from ‘./styles.module.css’`

`className={styles.error}`

### Tailwind
Tailwind CSS IntelliSense
`border-none rounded-md bg-emerald-700 text-white cursor-pointer`

`npm i -D tailwindcss @tailwindcss/vite `

in vite config

```
import tailwindcss from “@tailwindcss/vite”;
export default defineConfig({
  plugins: [react(), tailwindcss()],
});

in index.css
@import ‘tailwindcss’;

prettier: “plugins”: [“prettier-plugin-tailwindcss”]
```


```
className={`border-1 h-6 w-6  inline-flex flex-col rounded-md border-  transparent p-3 text-left
```


## Server
SPA is ok for user data app and not promo material (JS may be slow and no SPA)

SPA is cheap to host - s3/cdn


RSCs have access to cookies, allowing cookie-based authentication and authorization checks. 

```

npx create-next-app@latest app --ts --tailwind --eslint --app --src-dir --import-alias “@/*” --turbopack

export async function Person({ id }: { id: string }) {
    const result = await db

    ...
    return (
        <main>
             <h1>{


export async function GET(request: NextRequest) {
  const criteria =
    request.nextUrl.searchParams.get(‘criteria’);

{ params }: { params: Promise<{ id: string }> }
) {
  const id = Number((await params).id);
```


Developer tools> React components list. You will see a Server badge

 Client Component, the file must contain ‘use client’ at the top, example window object or click handler

 ```
 const mediaQuery = window.matchMedia(
            ‘(prefers-color-scheme: dark)’,
        );
        setColorMode(
             mediaQuery.matches ? ‘dark’ : ‘light’
        );
 ```

 While a Client Component cannot directly import an RSC, an RSC can be passed as a prop.


 src/app/posts/page.tsx
`import { posts } from ‘@/data/posts’;`

  http://localhost:3000/posts


  `import Link from ‘next/link’; <Link href={`/posts/${post.id}`}>`



Client component is useRouter:

```
const router = useRouter();

router.push(‘/some-path’);

//children

export default function RootLayout({ children }:


import { usePathname } from ‘next/navigation’;
const pathname = usePathname();


---

//params
src/app/posts/[id].page.tsx folder
export default async function Post({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const id = (await params).id;
    return <main>Blog post {id}</main>;
}
or

‘use client’;
import { useParam, notFound  } from ‘next/navigation’;
const params = useParams<{id: string}>();

```

then search

```
{
    searchParams,
}: {
    searchParams: Promise<{
        [key: string]: string | string[] | undefined;
    }>;
}) {
    const params = await searchParams;


    or


‘use client’;
import { useSearchParams } from ‘next/navigation’;
```

### db
`npm i @libsql/client`

```
const client = createClient({
  url: 'file:src/data/blog.db',
});

await client.execute(
  `CREATE TABLE IF NOT EXISTS posts (
```

node src/scripts/[createDatabase](https://github.com/PacktPublishing/Learn-React-with-TypeScript-Third-Edition/blob/main/Chapter07/start/src/scripts/createDatabase.mjs).mjs

 SQLite3 Editor ext of vs code

```
export async function getAllPosts() {
    const client = createClient({
        url: process.env.DB_URL ?? ‘’,
    });
    const data = await client.execute(
        ‘SELECT id, title, description FROM posts’,
    );
    // await client.execute({ sql: ‘SELECT id, title, description FROM posts WHERE id               = ?’,  args: [id],  });
    client.close();
    return data.rows as unknown as Post[];
}
```


A popular library called Zod can elegantly do schema validation checks.

```
import { z } from ‘zod’;
export const postSchema = z.object({
    id: z.number(),
    title: z.string(),
export const postsSchema = z.array(postSchema)


later

getAllPosts() {
    ...
    return postsSchema.parse(data.rows);
```


only a func as server, works with onClick={deleteProduct} too

```
async function deleteProduct() {
        ‘use server’;
```



### suspense/error

```
async function delay() {
    await new Promise((resolve) =>
        setTimeout(resolve, 1000),
    );
}
 <Suspense fallback={<div>Loading...</div>}>
            <Name />
        </Suspense>

npm i react-error-boundary
 <ErrorBoundary 
                FallbackComponent={ErrorAlert}
                onError={(error, info) => {
                    // Log to error service
                }}
            >
```

## Tanstack
https://tkdodo.eu/blog/why-you-want-react-query.

states, loading, error 

```
npm i @tanstack/react-query

App() {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>

const { data, error, isPending } = useQuery({
    queryKey: [‘products’, id],
    queryFn: () =>
      fetch(
        `https://some-server.com/products/${id}`,
      ).then((res) => res.json()),
  });
  if (isPending) return ‘Loading... ‘;
  if (error) return ‘Error: ‘ + error.message;
  return (
    <div>
      <h2>{data.name}</h2>


queryClient.invalidateQueries({ queryKey: [‘products’] });




----


queryFn: async () => {
      const response = await fetch(
        `/api/posts/${id}`,
      );
      if (!response.ok) {
          throw new Error(

return response.json() as Promise<Posts>



or from zod


postsSchema.parse(
        await response.json(),
```


## metation
```
//isPending, isSuccess, and isError.
const { mutate, isPending, isError } = useMutation({
  mutationFn: (newProduct) => createProduct(newProduct),
  onSuccess: async () => {
    await queryClient.invalidateQueries({
      queryKey: [‘products’],
    }), 
  },
});
async function handleClick() {
  mutate({
    name: ‘New product’,
    description: ‘New product description’,
  });
}
```


## form
```
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;

import Form from ‘next/form’;


client = createClient({
      url: process.env.DB_URL ?? ‘’,
    });
    await client.execute({
      sql: ‘INSERT INTO 

async function handleAction( formData: FormData) { const contact = Object.fromEntries(
      formData,
    ) as Contact;}
    

or POST(request: NextRequest) {
  const data = await request.json();
  const result = await insertContact(data); 

const { push } = useRouter();
```

ZOD

```
z.object({
  name: z
    .string()
    .min(1, {
      message: ‘You must enter your name’,
    })
```


### client
```
const { pending, data } = useFormStatus();
//A downside of useFormStatus is that it must be in a child component of the form element



const [
  actionState,
  formAction,
  isPending,
] = useActionState(serverAction, initialState);


const [
    { ok, error, formData },
    formAction,
    isPending,
  ] = useActionState(insertContact, {
    ok: false,
    error: ‘’,
    formData: new FormData(),

<input ... name=”name”
  defaultValue={
    (formData.get(‘name’) ?? ‘’) as string
  }
/>


function formatZodErrors(error: z.ZodError) {
```

#### React Hook Form
```
const {
  register,
  handleSubmit,
  formState: { errors, isSubmitting, isSubmitSuccessful }
} = useForm<FieldValues>({
  resolver: zodResolver(schema)
});


<input {...register(‘name’, { required: ‘You must enter a name’ })} />

{errors.name && <div>{errors.name.message}</div>}

<form onSubmit={handleSubmit(onSubmit)}>


npm i react-hook-form @hookform/resolvers


const { ... } = useForm( ... );
const formRef = useRef<HTMLFormElement>(null);

function onSubmit() {
  if (!formRef.current) {
    return;
  }
  formAction(new FormData(formRef.current));  
}
return (
  <form
    ref={formRef}
    action={formAction}
    onSubmit={handleSubmit(onSubmit)}


import { ..., startTransition } from ‘react’;
onSubmit() {
    startTransition(() => {
      if (!formRef.current) {
        return;
    }
      formAction(new FormData(formRef.current));
    });
```



startTransition marks a state update as non-urgent, allowing React to keep the UI responsive while rendering the update in the background


The pattern makes the app faster and more responsive. The useOptimistic Hook can be used to manage a variable that is expected to change during an action. 


full example
```
import * as z from "zod";

// Define schema
const FormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  age: z.number().min(18, "You must be at least 18"),
});

export function SimpleForm() {
  const [data, setData] = React.useState<Record<string, string>>({
    name: "",
    email: "",
    age: "",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = FormSchema.parse(data);
      console.log("Validated data:", result);
    } catch (err) {
      const zodErrors = err.errors.reduce(
        (acc, fieldError) => ({ ...acc, [fieldError.path[0]]: fieldError.message }),
        {}
      );
      setErrors(zodErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name</label>
        <input
          name="name"
          value={data.name}
          onChange={(e) => setData((prev) => ({ ...prev, name: e.target.value }))}
        />
        {errors.name && <span>{errors.name}</span>}
      </div>
      <div>
        <label>Email</label>
        <input
          name="email"
          type="email"
          value={data.email}
          onChange={(e) => setData((prev) => ({ ...prev, email: e.target.value }))}
        />
        {errors.email && <span>{errors.email}</span>}
      </div>
      <div>
        <label>Age</label>
        <input
          name="age"
          type="number"
          value={data.age}
          onChange={(e) => setData((prev) => ({ ...prev, age: e.target.value }))}
        />
        {errors.age && <span>{errors.age}</span>}
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}

```

or


```
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import * as z from "zod";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  age: z.number().min(18, "You must be at least 18"),
});

type FormValues = z.infer<typeof schema>;

export function ProfileForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Validated data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} />
      {errors.email && <p>{errors.email.message}</p>}
      <input type="number" {...register("age", { valueAsNumber: true })} />
      {errors.age && <p>{errors.age.message}</p>}
      <button type="submit">Save</button>
    </form>
  );
}

```


## state

- params
- `} = use(UserContext);, UserContext = createContext<UserState>({, <UserContext value={{}}  > {children} `
- centralized store, which is created using Zustand’s create
```
const useCountStore = create((set) => ({
  count: 0,
  inc: () => set((state) => ({ count: state.count + 1 })),
```

- ` const inc = useCountStore((state) => state.inc);`


## Tests
`.test.ts for tests on pure functions and .test.tsx for tests on components. Alternatively, a .spec.*`


```
toStrictEqual for checking the values in an object or array. This recursively checks
expect(someResult).toStrictEqual({/toMatch/toContain/not.toBe
  field1: ‘something’,
  field2: ‘something else’
});


import { defineConfig, mergeConfig } from “vite”;
import { 
  defineConfig as defineVitestConfig 
} from “vitest/config”;
const viteConfig = defineConfig({
  plugins: [react()],
});
const vitestConfig = defineVitestConfig({
  test: {
    globals: true,
  },
});
export default mergeConfig(viteConfig, vitestConfig);

expect(() => {
    mycomponent(...)
  }).toThrow(
    ‘value is not a string or a number’
  );
```

React Testing Library

```
render(<Heading>Some heading</Heading>);
  const heading = screen.getByText(‘Some heading’);
  expect(heading).toBeInTheDocument();
```



functions
```
ByLabelText, getByLabelText, queryByLabelText, getAllByLabelText, findByLabelText, findAllByLabelText,
ByPlaceholderText, getByPlaceholderText, queryByPlaceholderText, getAllByPlaceholderText, findByPlaceholderText, findAllByPlaceholderText,
ByText, getByText, queryByText, getAllByText, findByText, findAllByText,
ByDisplayValue, getByDisplayValue, queryByDisplayValue, getAllByDisplayValue, findByDisplayValue, findAllByDisplayValue,
ByAltText, getByAltText, queryByAltText, getAllByAltText, findByAltText, findAllByAltText,
ByTitle, getByTitle, queryByTitle, getAllByTitle, findByTitle, findAllByTitle,
ByRole, getByRole, queryByRole, getAllByRole, findByRole, findAllByRole,
ByTestId, getByTestId, queryByTestId, getAllByTestId, findByTestId, findAllByTestId


getBy* – sync, throws if not found

queryBy* – sync, returns null if not found

getAllBy* – sync, returns array (may be empty)

findAllBy* – async, waits for elements to appear

findBy* – async,


data-testid={`Checklist__input__${
    idValue.toString()}`}

fireEvent.click(screen.getByText(‘Save’));
```


coverage

`npm i -D @vitest/coverage-v8`