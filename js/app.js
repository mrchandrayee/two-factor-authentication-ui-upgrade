(() => {
  const DEMO_CODE = "123456";
  const selectInputs = container => [...container.querySelectorAll("input")];

  function wireOtp(container, onComplete) {
    const inputs = selectInputs(container);
    inputs.forEach((input,index) => {
      input.addEventListener("input", () => {
        const digit = input.value.replace(/\\D/g,"").slice(-1);
        input.value = digit;
        input.classList.toggle("filled",!!digit);
        if (digit && index < inputs.length-1) inputs[index+1].focus();
        if (inputs.every(field => field.value.length===1)) onComplete();
      });
      input.addEventListener("keydown",event => {
        if(event.key==="Backspace" && !input.value && index>0){
          inputs[index-1].value="";
          inputs[index-1].classList.remove("filled");
          inputs[index-1].focus();
        }
        if(event.key==="ArrowLeft" && index>0){event.preventDefault();inputs[index-1].focus();}
        if(event.key==="ArrowRight" && index<inputs.length-1){event.preventDefault();inputs[index+1].focus();}
      });
      input.addEventListener("paste",event => {
        const pasted=(event.clipboardData?.getData("text")||"").replace(/\\D/g,"").slice(0,6);
        if(!pasted)return;
        event.preventDefault();
        inputs.forEach((field,i)=>{
          field.value=pasted[i]||"";
          field.classList.toggle("filled",!!field.value);
        });
        inputs[Math.min(pasted.length,inputs.length)-1].focus();
        if(pasted.length===6)onComplete();
      });
    });
    return {
      value:()=>inputs.map(input=>input.value).join(""),
      clear:()=>inputs.forEach(input=>{input.value="";input.classList.remove("filled");}),
      fill:code=>inputs.forEach((input,i)=>{input.value=code[i]||"";input.classList.toggle("filled",!!input.value);})
    };
  }

  const basicCard=document.querySelector(".basic-card");
  const basicOtp=wireOtp(basicCard.querySelector(".basic-otp"),()=>{});
  const basicError=basicCard.querySelector(".basic-error");
  const basicSuccess=basicCard.querySelector(".basic-success");
  function verifyBasic(){
    const code=basicOtp.value();
    if(code.length!==6){shake(basicCard.querySelector(".basic-otp"));basicError.textContent="Please enter all 6 digits.";return;}
    if(code===DEMO_CODE){basicError.textContent="";basicSuccess.hidden=false;}
    else{basicSuccess.hidden=true;basicError.textContent="Invalid code. Try the demo code 123456.";shake(basicCard.querySelector(".basic-otp"));}
  }
  basicCard.querySelector(".basic-verify").addEventListener("click",verifyBasic);
  basicCard.querySelector(".basic-resend").addEventListener("click",()=>{
    basicOtp.clear();basicSuccess.hidden=true;basicError.textContent="A new demo code is ready: 123456.";basicCard.querySelector(".basic-otp input").focus();
  });

  const premiumCard=document.querySelector(".premium-card");
  const premiumDefault=premiumCard.querySelector(".premium-default-view");
  const premiumSuccess=premiumCard.querySelector(".premium-success-view");
  const premiumOtp=wireOtp(premiumCard.querySelector(".premium-otp"),()=>{});
  const premiumError=premiumCard.querySelector(".premium-error");
  const notice=premiumCard.querySelector(".method-notice");
  const timerLabel=premiumCard.querySelector(".timer-value");
  let remaining=30;
  let timerId;
  function updateTimer(){
    const mm=String(Math.floor(remaining/60)).padStart(2,"0");
    const ss=String(remaining%60).padStart(2,"0");
    timerLabel.textContent=`${mm}:${ss}`;
    if(remaining===0){clearInterval(timerId);premiumError.textContent="Code expired. Select another method or restart the demo.";return;}
    remaining--;
  }
  updateTimer();
  timerId=setInterval(updateTimer,1000);

  function verifyPremium(){
    const code=premiumOtp.value();
    if(code.length!==6){premiumError.textContent="Please enter all 6 digits.";shake(premiumCard.querySelector(".premium-otp"));return;}
    if(code!==DEMO_CODE){premiumError.textContent="Invalid code. Use demo code 123456.";shake(premiumCard.querySelector(".premium-otp"));return;}
    if(remaining<=0){premiumError.textContent="Code expired. Restart the demo to try again.";return;}
    premiumError.textContent="";
    premiumDefault.hidden=true;
    premiumSuccess.hidden=false;
    clearInterval(timerId);
  }
  premiumCard.querySelector(".premium-verify").addEventListener("click",verifyPremium);
  premiumCard.querySelector(".qr-method").addEventListener("click",()=>{
    notice.textContent="QR Code method selected (UI demo only).";
  });
  premiumCard.querySelector(".sms-method").addEventListener("click",()=>{
    notice.textContent="Text Message method selected (UI demo only).";
  });
  premiumCard.querySelector(".back-button").addEventListener("click",()=>{
    premiumOtp.clear();premiumError.textContent="";notice.textContent="";premiumOtp.clear();
    premiumCard.querySelector(".premium-otp input").focus();
  });
  premiumCard.querySelector(".continue-button").addEventListener("click",()=>{
    premiumSuccess.querySelector("p").textContent="Demo verification completed successfully.";
  });
  premiumCard.querySelector(".restart-button").addEventListener("click",()=>{
    premiumSuccess.hidden=true;premiumDefault.hidden=false;premiumOtp.clear();premiumError.textContent="";notice.textContent="";
    remaining=30;updateTimer();timerId=setInterval(updateTimer,1000);
    premiumCard.querySelector(".premium-otp input").focus();
  });

  function shake(element){
    element.classList.remove("shake");
    void element.offsetWidth;
    element.classList.add("shake");
    setTimeout(()=>element.classList.remove("shake"),360);
  }
})();