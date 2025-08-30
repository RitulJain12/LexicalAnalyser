const runBtn = document.getElementById('runBtn');
const codeInput = document.getElementById('codeInput');
const tokenList = document.getElementById('tokenList');
let clrbtn=document.querySelector(".clear");

function addKeywordToDiv(token, type) {
    const newDiv = document.createElement("div");
    newDiv.textContent = `${token} is: ${type}`;
    newDiv.classList.add(type);
    tokenList.appendChild(newDiv);
}

const cppKeywords = [
  "alignas", "alignof", "and", "and_eq", "asm", "atomic_cancel",
  "atomic_commit", "atomic_noexcept", "auto", "bitand", "bitor", "bool",
  "break", "case", "catch", "char", "char8_t", "char16_t", "char32_t",
  "class", "compl", "concept", "const", "consteval", "constexpr", "constinit",
  "const_cast", "continue", "co_await", "co_return", "co_yield", "decltype",
  "default", "delete", "do", "double", "dynamic_cast", "else", "enum",
  "explicit", "export", "extern", "false", "float", "for", "friend", "goto",
  "if", "inline", "int", "long", "mutable", "namespace", "new", "noexcept",
  "not", "not_eq", "nullptr", "operator", "or", "or_eq", "private",
  "protected", "public", "register", "reinterpret_cast", "requires",
  "return", "short", "signed", "sizeof", "static", "static_assert",
  "static_cast", "struct", "switch", "synchronized", "template", "this",
  "thread_local", "throw", "true", "try", "typedef", "typeid", "typename",
  "union", "unsigned", "using", "virtual", "void", "volatile", "wchar_t",
  "while", "xor", "xor_eq"
];
function isKeyword(token){ return cppKeywords.includes(token); }
function isIdentifier(token){
    if(token.length===0) return false;
    if(!/[a-zA-Z_]/.test(token[0])) return false;
    for(let i=1;i<token.length;i++){
        if(!/[a-zA-Z0-9_]/.test(token[i])) return false;
    }
    return true;
}
function isNumber(token){
    if(token.length===0) return false;
    let start=0, dotCount=0;
    if(token[0]==='-') start=1;
    for(let i=start;i<token.length;i++){
        let ch=token[i];
        if(ch==='.'){
            dotCount++;
            if(dotCount>1) return false;
        } else if(!/[0-9]/.test(ch)) return false;
    }
    return true;
}

function processToken(token){
    if(isKeyword(token)) addKeywordToDiv(token,"Keyword");
    else if(isIdentifier(token)) addKeywordToDiv(token,"Identifier");
    else if(isNumber(token)) addKeywordToDiv(token,"Number");
    else addKeywordToDiv(token,"Other");
}

function Called(s){
    let token="";
    const breakers = " ;,(){}[]+-*/=<>&|!";
    for(let i=0;i<s.length;i++){
        let c = s[i];
        if(/\s/.test(c)){
            if(token.length){ processToken(token); token=""; }
        }
        else if(breakers.includes(c)){
            if(token.length){ processToken(token); token=""; }
            addKeywordToDiv(c,"Operator/Separator");
        } else token+=c;
    }
    if(token.length) processToken(token);
}

runBtn.addEventListener("click",()=>{ Called(codeInput.value); 
  if(codeInput.value=="") alert("TypeSomething");
  else{
    runBtn.style.display=`none`;
  clrbtn.style.display=`block`;
  }
});
clrbtn.addEventListener("click",()=>{
  codeInput.value="";
  tokenList.innerHTML="";
  clrbtn.style.display='none';
  runBtn.style.display=`block`;
})
