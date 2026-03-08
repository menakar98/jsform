var textarea=document.getElementById("message")
var counter=document.getElementById("counter")
var warning=document.getElementById("warning")

var max=200

textarea.addEventListener("input",updateCount)

function updateCount()
{

var text=textarea.value
var length=text.length

if(length>max)
{
textarea.value=text.substring(0,max)
warning.innerHTML="Character limit reached"
length=max
}
else
{
warning.innerHTML=""
}

counter.innerHTML=length+" / "+max+" characters"

}