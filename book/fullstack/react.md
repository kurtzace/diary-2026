 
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
```