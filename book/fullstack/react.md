 
 ## TODO
 TanStack Query/Table, React Hook Form, Zod, Radix UI, Tailwind CSS.


 # Learn React with TypeScript
 Carl Rippon oreilly

https://github.com/PacktPublishing/Learn-React-with-TypeScript-Third-Edition/tree/main/.  

`npm create vite@latest` or `npm create vite@latest alert -- --template react-ts`
 `eslint: probe`: ts/tsreact,‘react/prop-typesf ‘off


`npm i -D eslint-config-prettier`


```
createRoot(d...getElementById(‘root’)).render(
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
import { useState, type ReactNode } from ‘react’;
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

