// OBJECTS
// DRY PRINCIPLE:  Don't repeat yourself.

/**type Employee = {
    readonly id: number,
    name: string,
    retire: (date: Date) => void

}

let employee: Employee {
} = { 
    id: 1, 
    name: 'Mosh', 
    retire: (date: Date) => {
        console.log(date)
    }
}**/


// UNION TYPES

/** function kgTolbs(weight: number | string): number {
    // NARROWING 
    if (typeof weight === 'number') 
        return weight * 2.2;
    else 
        return parseInt(weight) * 2.2;
}

kgTolbs(10);
kgTolbs('10kg'); **/

// INTERSECTION TYPES

/** type Draggable = {
    drag: () => void
};

type Resizable = {
    resize: () => void
};


// AN INTERSECTION TYPE

type UIwidget = Draggable & Resizable;

let texBox: UIwidget = {
    drag: () => {},
    resize: () => {}
}**/


// LITERAL TYPES
// WE ANNOTATE IT WITH A LITERAL (EXACT, SPECIFIC VALUE)

//type Quantity = 50 | 100
//let quantity: Quantity = 100

//type Metric = 'cm' | 'inch'

// NULLABLES TYPES

/** function greet(name: string | null | undefined ) {
    if (name)
      console.log(name.toUpperCase())
    else
      console.log('Hola')
}

greet(undefined)**/

// OPTIONAL CHAINING


type Customer = {
    birthday?: Date
};

function getCustomer(id: number): Customer | null | undefined {
    return id === 0 ? null : { birthday: new Date() };
}

let customer = getCustomer(2);
// OPTIONAL PROPERTY ACCESS OPERATOR
    console.log(customer?.birthday?.getFullYear())

// Optional element access operator

// customers?.[0]

// optional call