
//localStorage.clear();
let products= [ {title:'Harry Potter',imagesrc:'harrypotter.jpeg',price:1000,id:1},
                {title:'Sherlock Holmes',imagesrc:'sherlockholmes.jpeg',price:300,id:2},
                {title:'Chronicles of Narnia',imagesrc:'narnia.jpeg',price:800,id:3},
                {title:"Uncle Tom's Cabin",imagesrc:'uncletomscabin.jpeg',price:600,id:4},
                {title:"Pride and Prejudice",imagesrc:'prideandprejudice.jpeg',price:1000,id:5},
                {title:"Lord of the Rings",imagesrc:'lordoftherings.jpeg',price:1200,id:6},
                {title:'Goosebumps',imagesrc:'goosebumps.jpeg',price:150,id:7},
                {title:'1984',imagesrc:'1984.jpeg',price:400,id:8} ];

let open= localStorage.getItem('open')??'no';

const retrieved= JSON.parse(localStorage.getItem('cart')) || [];
const map= new Map(retrieved);
window.addEventListener('load',stackCart);

console.log(localStorage);
console.log(retrieved);


const bookCards= document.querySelectorAll('.book-card');
let x=0;

for(const book of bookCards)
{
  const title= book.querySelector('.book-name');
  const image= book.querySelector('img');
  const price= book.querySelector('.book-price');
  const button= book.querySelector('.add-to-cart');

  title.innerText= products[x].title;
  image.src= products[x].imagesrc; image.style.objectFit= 'contain';
  price.innerText= 'Rs. '+products[x].price;
  if(!map.has(products[x].title))
  {
    button.addEventListener('click',(event)=>
    {
      event.stopPropagation(); addToCart(book);
      //add the controller when clicked
      replaceAddToCartBtn(book,button,title);
    });
  }
  else
  {
    replaceAddToCartBtn(book,button,title);
  }

  x++;
}

const cart= document.querySelector('.cart');
const cartButton= document.querySelector('.cart-toggle');
cartButton.addEventListener('click',()=>{ cart.classList.add('active');});

document.addEventListener('click',(event)=>{
                                            if(!cart.contains(event.target) && !cartButton.contains(event.target)){cart.classList.remove('active');}
                                           });

function replaceAddToCartBtn(book,button,title)
{
    button.remove();
    const control= document.createElement('div'); control.classList.add('product-qty-control');
    const minusbtn= document.createElement('button'); minusbtn.classList.add('product-qty-btn');
    const num= document.createElement('span'); num.classList.add('product-cart-qty');
    const plusbtn= document.createElement('button'); plusbtn.classList.add('product-qty-btn');
    minusbtn.innerText= '-'; plusbtn.innerText='+';
    num.innerText= map.get(title.innerText);

    minusbtn.addEventListener('click',(event)=>
    {
      event.stopPropagation();
      let removed=0;
      if(num.innerText=='1')
      {
        //remove and add the add to cart button
        removeController(book,control,title);
        removed=1;
      }
      else
      {
        //decrease the quantity in the product div
        let c= Number(num.innerText); c--;
        num.innerText=c;
      }

      //then search for the appropriate cart item and decrease accordingly
      const cartitems= document.querySelectorAll('.cart-item');
      for(const cartitem of cartitems)
      {
        const name= cartitem.querySelector('.cart-name');
        if(name.innerText==title.innerText)
        {
          if(removed==1)
          {
            const rmvbtn= cartitem.querySelector('.remove-item');
            rmvbtn.click();
            /*control.remove();
            const addbtn= document.createElement('button');
            addbtn.classList.add('add-to-cart'); addbtn.innerText=*/
            break;
          }
          const minbtn= cartitem.querySelector('.minus');
          minbtn.click();
          break;
        }
      }
    });
    plusbtn.addEventListener('click',(event)=>
    {
      event.stopPropagation();
      //increase the count in the product div
      //search in cart and increase there
      let c= Number(num.innerText); c++;
      num.innerText= c;

      const cartitems= document.querySelectorAll('.cart-item');
      for(const cartitem of cartitems)
      {
        const name= cartitem.querySelector('.cart-name');
        if(name.innerText== title.innerText)
        {
          const plsbtn= cartitem.querySelector('.plus');
          plsbtn.click();
          break;
        }
      }
    });
    control.appendChild(minusbtn);
    control.appendChild(num);
    control.appendChild(plusbtn);
    book.appendChild(control);

}

function stackCart()
{
  map.forEach((value,key)=>
  {
    const bookname= products.find(item=> item.title===key);
    let id= key;

    const item= document.createElement('div'); item.classList.add('cart-item');
    const image= document.createElement('img');
    const details= document.createElement('div'); details.classList.add('cart-details');
      const name= document.createElement('p'); name.classList.add('cart-name');
      const price= document.createElement('p');price.classList.add('cart-price');
      const itemTotal= document.createElement('p'); itemTotal.classList.add('item-total');
      const actions= document.createElement('div'); actions.classList.add('cart-actions');
        const quantity= document.createElement('div'); quantity.classList.add('qty-control');
        const minusbtn= document.createElement('button'); minusbtn.classList.add('qty-btn'); minusbtn.classList.add('minus');
        const num= document.createElement('span'); num.classList.add('cart-qty');
        const plusbtn= document.createElement('button'); plusbtn.classList.add('qty-btn'); plusbtn.classList.add('plus');

        const button= document.createElement('button'); button.classList.add('remove-item');

        minusbtn.innerText='-'; plusbtn.innerText='+';
        minusbtn.addEventListener('click',(event)=>removeItem(event,item,num,id));
        num.innerText= map.get(id);
        plusbtn.addEventListener('click',(event)=>addItem(event,id,map.get(id)));

        quantity.appendChild(minusbtn);
        quantity.appendChild(num);
        quantity.appendChild(plusbtn);
        actions.appendChild(quantity);

        button.innerText= 'Remove';
        button.addEventListener('click',(event)=>
        {
          event.stopPropagation();item.remove(); map.delete(id); const arr= Array.from(map);
          localStorage.setItem('cart',JSON.stringify(arr));
          totalUpdate();
          //remove the controller from the main item.
          const books= document.querySelectorAll('.book-card');
          for(const book of books)
          {
            const title= book.querySelector('h3');
            if(title.innerText==id)
            {
              const control= book.querySelector('.product-qty-control');
              removeController(book,control,title);
              break;
            }
          }

        });

        actions.appendChild(button);
      name.innerText=bookname.title;  details.appendChild(name);
      price.innerText='Rs. '+bookname.price;details.appendChild(price);
      itemTotal.innerText='Rs. '+bookname.price*map.get(id); details.appendChild(itemTotal);
      details.appendChild(actions);
    image.src=bookname.imagesrc; item.appendChild(image);
    item.appendChild(details);

    const itemList=document.querySelector('.cart-items');
    itemList.appendChild(item);

  });
  totalUpdate();
}

function addToCart(book)
{
  const bookname= book.querySelector('.book-name');
  const bookimg=  book.querySelector('img');
  const bookprice=book.querySelector('.book-price');

  let bookobj= {title:bookname.innerText, imagesrc:bookimg.getAttribute('src'), price: Number((bookprice.innerText).slice(4))};
  let id= bookobj.title; let c=0;
  if(map.has(id))
  {
    c=map.get(id);
  }
  c++;
  map.set(id,c);
  const arr= Array.from(map);
  localStorage.setItem('cart',JSON.stringify(arr));

  if(c==1)
  {
  const item= document.createElement('div'); item.classList.add('cart-item');
    const image= document.createElement('img');
    const details= document.createElement('div'); details.classList.add('cart-details');
      const name= document.createElement('p'); name.classList.add('cart-name');
      const price= document.createElement('p');price.classList.add('cart-price');
      const itemTotal= document.createElement('p'); itemTotal.classList.add('item-total');
      const actions= document.createElement('div'); actions.classList.add('cart-actions');
        const quantity= document.createElement('div'); quantity.classList.add('qty-control');
        const minusbtn= document.createElement('button'); minusbtn.classList.add('qty-btn'); minusbtn.classList.add('minus');
        const num= document.createElement('span'); num.classList.add('cart-qty');
        const plusbtn= document.createElement('button'); plusbtn.classList.add('qty-btn'); plusbtn.classList.add('plus');

        const button= document.createElement('button'); button.classList.add('remove-item');

        minusbtn.innerText='-'; plusbtn.innerText='+';
        minusbtn.addEventListener('click',(event)=>removeItem(event,item,num,id));
        num.innerText= map.get(id);
        plusbtn.addEventListener('click',(event)=>addItem(event,id,map.get(id)));

        quantity.appendChild(minusbtn);
        quantity.appendChild(num);
        quantity.appendChild(plusbtn);
        actions.appendChild(quantity);

        button.innerText= 'Remove';
        button.addEventListener('click',(event)=>
        {
          event.stopPropagation();item.remove();
          map.delete(id); const arr= Array.from(map); localStorage.setItem('cart',JSON.stringify(arr)); 
          totalUpdate();
          //remove the controller from the main item
          const books= document.querySelectorAll('.book-card');
          for(const book of books)
          {
            const title= book.querySelector('h3');
            if(title.innerText==id)
            {
              const control= book.querySelector('.product-qty-control');
              removeController(book,control,title);
              break;
            }
          }
        });

        actions.appendChild(button);
      name.innerText=bookname.innerText;  details.appendChild(name);
      price.innerText=bookprice.innerText;details.appendChild(price);
      itemTotal.innerText='Rs. '+(bookobj.price)*map.get(id); details.appendChild(itemTotal);
      details.appendChild(actions);
    image.src=bookimg.src; item.appendChild(image);
    item.appendChild(details);

  const itemList=document.querySelector('.cart-items');
  itemList.appendChild(item);
  }
  else
  {
    const itemList= document.querySelector('.cart-items');
    const items= itemList.querySelectorAll('.cart-item');
    for(const item of items)
    {
      const title= item.querySelector('.cart-name');
      if(title.innerText==id)
      {
        const quantity= item.querySelector('.cart-qty');
        quantity.innerText=c;
        break;
      }
    }
  }
  totalUpdate();
}

function makeCartItem()
{
  const item= document.createElement('div'); item.classList.add('cart-item');
    const image= document.createElement('img');
    const details= document.createElement('div'); details.classList.add('cart-details');
      const name= document.createElement('p'); name.classList.add('cart-name');
      const price= document.createElement('p');price.classList.add('cart-price');
      const itemTotal= document.createElement('p'); itemTotal.classList.add('item-total');
      const actions= document.createElement('div'); actions.classList.add('cart-actions');
        const quantity= document.createElement('div'); quantity.classList.add('qty-control');
        const minusbtn= document.createElement('button'); minusbtn.classList.add('qty-btn'); minusbtn.classList.add('minus');
        const num= document.createElement('span'); num.classList.add('cart-qty');
        const plusbtn= document.createElement('button'); plusbtn.classList.add('qty-btn'); plusbtn.classList.add('plus');

        const button= document.createElement('button'); button.classList.add('remove-item');

        minusbtn.innerText='-'; plusbtn.innerText='+';
        minusbtn.addEventListener('click',(event)=>removeItem(event,item,num,id));
        num.innerText= map.get(id);
        plusbtn.addEventListener('click',(event)=>addItem(event,id,map.get(id)));

        quantity.appendChild(minusbtn);
        quantity.appendChild(num);
        quantity.appendChild(plusbtn);
        actions.appendChild(quantity);

        button.innerText= 'Remove';
        button.addEventListener('click',(event)=>
        {
          event.stopPropagation();item.remove();
          map.delete(id); const arr= Array.from(map); localStorage.setItem('cart',JSON.stringify(arr)); 
          totalUpdate();
          //remove the controller from the main item
          const books= document.querySelectorAll('.book-card');
          for(const book of books)
          {
            const title= book.querySelector('h3');
            if(title.innerText==id)
            {
              const control= book.querySelector('.product-qty-control');
              removeController(book,control,title);
              break;
            }
          }
        });

         actions.appendChild(button);
      name.innerText=bookname.innerText;  details.appendChild(name);
      price.innerText=bookprice.innerText;details.appendChild(price);
      itemTotal.innerText='Rs. '+(bookobj.price)*map.get(id); details.appendChild(itemTotal);
      details.appendChild(actions);
    image.src=bookimg.src; item.appendChild(image);
    item.appendChild(details);

  const itemList=document.querySelector('.cart-items');
  itemList.appendChild(item);
}

function totalUpdate()
{
  const cartFooter= document.querySelector('.cart-footer');
  const totalDisp=cartFooter.querySelector('h3');
  const cart= document.querySelectorAll('.cart-item');
  let total=0;

  map.forEach((value,key)=>
  {
    const book= products.find(item=> item.title===key);

    for(const item of cart)
    {
      const title= item.querySelector('.cart-name');
      if(title.innerText==key)
      {
        const itTot= item.querySelector('.item-total');
        const price= item.querySelector('.cart-price');
        let p= Number((price.innerText).slice(4)); console.log(p);
        itTot.innerText= 'Rs. '+book.price*value;
      }
    }
    total+= (book.price*value);
  });

  totalDisp.innerText= 'Total: Rs. '+total;
}

function removeItem(event,item,num,id)
{
  event.stopPropagation();
  let c= map.get(id);c--;
  if(c==0){item.remove(); map.delete(id);}
  else{num.innerText= c; map.set(id,c);}
  const arr= Array.from(map);
  localStorage.setItem('cart',JSON.stringify(arr));
  totalUpdate();

  if(c!=0)
  {
    const books= document.querySelectorAll('.book-card');
    for(const book of books)
    {
      const title= book.querySelector('h3');
      if(title.innerText==id)
      {
        const numP= book.querySelector('span');
        numP.innerText= c;
        break;
      }
    }
  }
  else
  {
    //remove controller and put add button
    const books= document.querySelectorAll('.book-card');
    for(const book of books)
    {
      const title= book.querySelector('h3');
      if(title.innerText==id)
      {
        const control= book.querySelector('.product-qty-control');
        removeController(book,control,title);
        break;
      }
    }
  }
}

/*this function is called only when an item
has already been added to the cart,*/
function addItem(event,id,c)
{
  c++; map.set(id,c);
  const arr= Array.from(map);
  localStorage.setItem('cart',JSON.stringify(arr));

  const itemList= document.querySelector('.cart-items');
  const items= itemList.querySelectorAll('.cart-item');
  for(const item of items)
  {
    const title= item.querySelector('.cart-name');
    if(title.innerText==id)
    {
      const quantity= item.querySelector('.cart-qty');
      quantity.innerText=c;
      break;
    }
  }

  const books= document.querySelectorAll('.book-card');
  for(const book of books)
  {
    const title= book.querySelector('h3');
    if(title.innerText==id)
    {
      const numP= book.querySelector('span');
      numP.innerText=c;
      break;
    }
  }
  totalUpdate();
}

function removeController(book,control,title)
{
  control.remove();
  const addcartbtn= document.createElement('button');
  addcartbtn.classList.add('add-to-cart');
  addcartbtn.innerText= 'Add to Cart';
  addcartbtn.addEventListener('click',(event)=>
  {
    event.stopPropagation(); addToCart(book);
    replaceAddToCartBtn(book,addcartbtn,title);
  });
  book.appendChild(addcartbtn);
}

















