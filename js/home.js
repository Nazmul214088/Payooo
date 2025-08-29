const transactionData = []; 
//get value function for any input 
function getValue(getId){
    const value = parseInt(document.getElementById(getId).value);
    return value;
}
//log out button function
document.getElementById('logout').addEventListener('click', function(e){
    e.preventDefault();
    window.location.href = "../index.html";
});

//Add money button function
document.getElementById('btn_add_money').addEventListener('click', function(e){
    const currentPin = 1234;
    const yourAccount = 1234567890;

    e.preventDefault(); 
    const accountNumber = getValue('account_number_add_money');
    const pinNUmber = getValue('pin_number_add_money');
    const currentMoney = parseInt(document.getElementById('current_money').innerText);
    const addMoney = getValue('addCredit');
    if(currentPin !== pinNUmber){
        alert("Invalid pin number!");
        return;
    }
    if(yourAccount !== accountNumber){
        alert("Invalid Account number!");
        return;
    }
    document.getElementById('current_money').innerText = currentMoney + addMoney;
    document.getElementById('addMoneyForm').reset();

    //Trransaction data store 
    const T_data = {
        transcationName: "Add Money",
        time: new Date().toLocaleTimeString()
    };
    transactionData.push(T_data);

});

//Cash out button function
document.getElementById('btn_withdraw_money').addEventListener('click', function(e){
    const currentPin = 1234;

    e.preventDefault(); 
    const pinNumber = getValue('pinNumberCashout');
    const currentMoney = parseInt(document.getElementById('current_money').innerText);
    const withdrawAmount = getValue('withdrawAmount');
    if(currentPin !== pinNumber){
        alert("Invalid pin number!");
        return;
    }
    document.getElementById('current_money').innerText = currentMoney - withdrawAmount;

    document.getElementById('cashOutForm').reset();

    
    //Trransaction data store 
    const T_data = {
        transcationName: "Cash Out",
        time: new Date().toLocaleTimeString()
    };
    transactionData.push(T_data);
});
            
//Transfer money button function
document.getElementById('btnMoneyTransfer').addEventListener('click', function(e){
    const currentPin = 1234;
    const yourAccount = 1234567890;

    e.preventDefault(); 
    const accountNumber = getValue('userAccountTransfer');
    const pinNumber = getValue('pinNumberTransfer');
    const currentMoney = parseInt(document.getElementById('current_money').innerText);
    const transferAmount = getValue('transferAmount');
                
    if(currentPin !== pinNumber){
        alert("Invalid pin number!");
        return;
    }
    document.getElementById('current_money').innerText = currentMoney - transferAmount;
    document.getElementById('moneyTransferForm').reset();

    
    //Trransaction data store 
    const T_data = {
        transcationName: "Money Transfer",
        time: new Date().toLocaleTimeString()
    };
    transactionData.push(T_data);
});

//Pay Bill button function 
document.getElementById('btn_pay_now').addEventListener('click', function(e){
    const currentPin = 1234;
    const yourAccount = 1234567890;

    e.preventDefault(); 
    const accountNumber = getValue('biller_account_number');
    const pinNumber = getValue('pin_number_to_pay_bill');
    const currentMoney = parseInt(document.getElementById('current_money').innerText);
    const amount_to_pay = getValue('amount_to_pay');
                
    if(currentPin !== pinNumber){
        alert("Invalid pin number!");
        return;
    }
    document.getElementById('current_money').innerText = currentMoney - amount_to_pay;
    document.getElementById('paybillForm').reset();

    
    //Trransaction data store 
    const T_data = {
        transcationName: "Money Transfer",
        time: new Date().toLocaleTimeString()
    };
    transactionData.push(T_data);
});

//Transactions History
document.getElementById('transaction_history').addEventListener('click', function(){
    const transactionContainer = document.getElementById('transaction_history_data');
    for(const Data of transactionData){    
        const div = document.createElement('div');
        div.innerHTML = `
            <div id="card" class=" bg-[#fff] p-[15px] mt-[16px] rounded-[15px]">
                            <div class=" flex justify-between items-center">
                                <div class=" flex items-center">
                                    <div class=" h-[45px] w-[45px] mr-1 rounded-[100%] bg-[#F4F5F7] flex justify-center items-center">
                                        <img src="../assets/wallet1.png" alt="">
                                    </div>
                                    <div>
                                        <h3 class=" text-[#080808b3] text-[1rem] font-semibold">${Data.transcationName}</h3>
                                        <p class=" text-[#080808b3] text-[12px]">${Data.time}</p>
                                    </div>
                                </div>

                                <div class="line_container">
                                    <div class="line"></div>
                                    <div class="line"></div>
                                    <div class="line"></div>
                                </div>
                            </div>
                        </div>
        ` ;
        transactionContainer.appendChild(div);
    }
})
                
// display none
const cardsData = document.getElementsByClassName('card_data');
for(let data of cardsData){
    data.style.display = 'none';
}
//Add money section show
document.getElementById('add_money').style.cursor = 'pointer';
document.getElementById('add_money').addEventListener('click', function(){
    const cardsData = document.getElementsByClassName('card_data');
    for(let data of cardsData){
        data.style.display = 'none';
    }
    document.getElementById('addMoney').style.display = 'block';
});
//Add money section show
document.getElementById('add_money').style.cursor = 'pointer';
document.getElementById('add_money').addEventListener('click', function(){
    const allCard = document.querySelectorAll('#card_Container div');
    for(let c of allCard){
        c.classList.remove('card_active_design');
    }
    document.getElementById('add_money').classList.add('card_active_design')

    const cardsData = document.getElementsByClassName('card_data');
    for(let data of cardsData){
        data.style.display = 'none';
    }
    document.getElementById('addMoney').style.display = 'block';
});
//Cash out section show
document.getElementById('cash_out').style.cursor = 'pointer';
document.getElementById('cash_out').addEventListener('click', function(){
    const allCard = document.querySelectorAll('#card_Container div');
    for(let c of allCard){
        c.classList.remove('card_active_design');
    }
    document.getElementById('cash_out').classList.add('card_active_design')

    const cardsData = document.getElementsByClassName('card_data');
    for(let data of cardsData){
        data.style.display = 'none';
    }
    document.getElementById('cashOut').style.display = 'block';
});

//Money Transfer section show
document.getElementById('money_transfer').style.cursor = 'pointer';
document.getElementById('money_transfer').addEventListener('click', function(){
    const allCard = document.querySelectorAll('#card_Container div');
    for(let c of allCard){
        c.classList.remove('card_active_design');
    }
    document.getElementById('money_transfer').classList.add('card_active_design')

    const cardsData = document.getElementsByClassName('card_data');
    for(let data of cardsData){
        data.style.display = 'none';
    }
    document.getElementById('moneyTransfer').style.display = 'block';
});

//Get Bonus section show
document.getElementById('get_bonus').style.cursor = 'pointer';
document.getElementById('get_bonus').addEventListener('click', function(){
    const allCard = document.querySelectorAll('#card_Container div');
    for(let c of allCard){
        c.classList.remove('card_active_design');
    }
    document.getElementById('get_bonus').classList.add('card_active_design')

    const cardsData = document.getElementsByClassName('card_data');
    for(let data of cardsData){
        data.style.display = 'none';
    }
    document.getElementById('get_bonus_data').style.display = 'block';
});
//pay bill section show
const payBill = document.getElementById('pay_bill');
payBill.style.cursor = 'pointer';
payBill.addEventListener('click', function(){
    const allCard = document.querySelectorAll('#card_Container div');
    for(let c of allCard){
        c.classList.remove('card_active_design');
        console.log(c)
    }
    payBill.classList.add('card_active_design')

    const cardsData = document.getElementsByClassName('card_data');
    for(let data of cardsData){
        data.style.display = 'none';
    }
    document.getElementById('payBill').style.display = 'block';
});

//Transaction History section show
document.getElementById('transaction_history').style.cursor = 'pointer';
document.getElementById('transaction_history').addEventListener('click', function(){
    const allCard = document.querySelectorAll('#card_Container div');
    for(let c of allCard){
        c.classList.remove('card_active_design');
    }
    document.getElementById('transaction_history').classList.add('card_active_design')

    const cardsData = document.getElementsByClassName('card_data');
    for(let data of cardsData){
        data.style.display = 'none';
    }
    document.getElementById('transaction_history_data').style.display = 'block';
});

