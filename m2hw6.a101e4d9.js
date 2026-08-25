let e=document.querySelector("#form"),t=document.querySelector("#output");e.addEventListener("submit",e=>{e.preventDefault();let r=Number(e.currentTarget.elements.num.value),u=Number(e.currentTarget.elements.pow.value);t.textContent=`${function(e,t){let r=e;for(let u=1;u<t;u++)r*=e;return r}(r,u)}`});
//# sourceMappingURL=m2hw6.a101e4d9.js.map
