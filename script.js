let rowCount = 0;

/* ADD ROW */
function addRow() {
    rowCount++;

    inputTable.innerHTML += `
    <tr id="row${rowCount}">
        <td>P${rowCount}</td>
        <td><input type="number" id="at${rowCount}"></td>
        <td><input type="number" id="bt${rowCount}"></td>
        <td><input type="number" id="pr${rowCount}"></td>
        <td><button onclick="deleteRow(${rowCount})">❌</button></td>
    </tr>`;
}

/* DELETE */
function deleteRow(id) {
    document.getElementById("row"+id)?.remove();
}

/* GET DATA */
function getData() {
    let arr = [];

    for (let i = 1; i <= rowCount; i++) {
        let at = document.getElementById("at"+i);
        let bt = document.getElementById("bt"+i);

        if (!at || !bt) continue;

        let arrival = parseInt(at.value);
        let burst = parseInt(bt.value);
        let priority = parseInt(document.getElementById("pr"+i).value) || 0;

        if (!isNaN(arrival) && !isNaN(burst)) {
            arr.push({
                id: i,
                arrival,
                burst,
                remaining: burst,
                priority
            });
        }
    }

    return arr;
}

/* RUN */
function runScheduler() {
    let data = getData();
    if (!data.length) return alert("Enter processes");

    let type = algo.value;

    if (type === "fcfs") fcfs(data);
    else if (type === "sjf") sjf(data);
    else if (type === "srtf") srtf(data);
    else if (type === "rr") rr(data);
    else if (type === "priority_np") priorityNP(data);
    else if (type === "priority_p") priorityP(data);
}

/* RESULT */
function showResult(data) {
    resultTable.innerHTML = "";
    let totalWT = 0, totalTAT = 0;

    data.forEach(p => {
        totalWT += p.waiting;
        totalTAT += p.turnaround;

        resultTable.innerHTML += `
        <tr>
            <td>P${p.id}</td>
            <td>${p.waiting}</td>
            <td>${p.turnaround}</td>
        </tr>`;
    });

    avg.innerText =
        `Avg WT: ${(totalWT/data.length).toFixed(2)} | Avg TAT: ${(totalTAT/data.length).toFixed(2)}`;
}

/* GANTT */
function drawGantt(timeline) {
    gantt.innerHTML = "";

    let chart = document.createElement("div");
    chart.className = "gantt-chart";

    let timeRow = document.createElement("div");
    timeRow.className = "time-row";

    let t = 0;

    timeline.forEach(pid => {
        let block = document.createElement("div");
        block.className = "gantt-block";
        block.style.background = pid === "-" ? "gray" : `hsl(${pid*60},70%,50%)`;
        block.innerText = pid === "-" ? "Idle" : "P"+pid;

        chart.appendChild(block);

        let time = document.createElement("div");
        time.className = "time";
        time.innerText = t;
        timeRow.appendChild(time);

        t++;
    });

    let last = document.createElement("div");
    last.className = "time";
    last.innerText = t;
    timeRow.appendChild(last);

    gantt.appendChild(chart);
    gantt.appendChild(timeRow);
}

/* FCFS */
function fcfs(data){
    let list=[...data].sort((a,b)=>a.arrival-b.arrival);
    let time=0,timeline=[];

    list.forEach(p=>{
        if(time<p.arrival) time=p.arrival;

        for(let i=0;i<p.burst;i++){ timeline.push(p.id); time++; }

        p.turnaround=time-p.arrival;
        p.waiting=p.turnaround-p.burst;
    });

    showResult(list);
    drawGantt(timeline);
}

/* SJF */
function sjf(data){
    let list=[...data],time=0,timeline=[],done=[];

    while(list.length){
        let avail=list.filter(p=>p.arrival<=time);
        if(!avail.length){ timeline.push("-"); time++; continue; }

        avail.sort((a,b)=>a.burst-b.burst);
        let p=avail[0];

        for(let i=0;i<p.burst;i++){ timeline.push(p.id); time++; }

        p.turnaround=time-p.arrival;
        p.waiting=p.turnaround-p.burst;

        done.push(p);
        list=list.filter(x=>x.id!==p.id);
    }

    showResult(done);
    drawGantt(timeline);
}

/* SRTF */
function srtf(data){
    let list=data.map(p=>({...p}));
    let time=0,timeline=[];

    while(list.some(p=>p.remaining>0)){
        let avail=list.filter(p=>p.arrival<=time && p.remaining>0);
        if(!avail.length){ timeline.push("-"); time++; continue; }

        avail.sort((a,b)=>a.remaining-b.remaining);
        let p=avail[0];

        p.remaining--;
        timeline.push(p.id);
        time++;

        if(p.remaining===0){
            p.turnaround=time-p.arrival;
            p.waiting=p.turnaround-p.burst;
        }
    }

    showResult(list);
    drawGantt(timeline);
}

/* RR */
function rr(data){
    let q=parseInt(quantum.value);
    if(!q) return alert("Enter quantum");

    let list=data.map(p=>({...p}));
    let queue=[],time=0,timeline=[];

    while(true){
        list.forEach(p=>{
            if(p.arrival===time) queue.push(p);
        });

        if(queue.length){
            let p=queue.shift();
            let exec=Math.min(q,p.remaining);

            for(let i=0;i<exec;i++){ timeline.push(p.id); time++; }

            p.remaining-=exec;

            if(p.remaining>0) queue.push(p);
            else{
                p.turnaround=time-p.arrival;
                p.waiting=p.turnaround-p.burst;
            }
        } else {
            if(list.every(p=>p.remaining===0)) break;
            timeline.push("-");
            time++;
        }
    }

    showResult(list);
    drawGantt(timeline);
}

/* PRIORITY NON-PREEMPTIVE */
function priorityNP(data){
    let list=[...data],time=0,timeline=[],done=[];

    while(list.length){
        let avail=list.filter(p=>p.arrival<=time);
        if(!avail.length){ timeline.push("-"); time++; continue; }

        avail.sort((a,b)=>a.priority-b.priority);
        let p=avail[0];

        for(let i=0;i<p.burst;i++){ timeline.push(p.id); time++; }

        p.turnaround=time-p.arrival;
        p.waiting=p.turnaround-p.burst;

        done.push(p);
        list=list.filter(x=>x.id!==p.id);
    }

    showResult(done);
    drawGantt(timeline);
}

/* PRIORITY PREEMPTIVE */
function priorityP(data){
    let list=data.map(p=>({...p}));
    let time=0,timeline=[];

    while(list.some(p=>p.remaining>0)){
        let avail=list.filter(p=>p.arrival<=time && p.remaining>0);
        if(!avail.length){ timeline.push("-"); time++; continue; }

        avail.sort((a,b)=>a.priority-b.priority);
        let p=avail[0];

        p.remaining--;
        timeline.push(p.id);
        time++;

        if(p.remaining===0){
            p.turnaround=time-p.arrival;
            p.waiting=p.turnaround-p.burst;
        }
    }

    showResult(list);
    drawGantt(timeline);
}