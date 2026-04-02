function hitungtotalbelanja(totalbelanja, ismember){

    let diskon = 0;

    if (totalbelanja >= 500000) {
        diskon = 0.2;    
   } else if (totalbelanja >= 300000) {
        diskon = 0.1;
    }

    //jika member true eksekusi kode ini kalau is member jangan eksekusi 
    if (ismember) {
        diskon = diskon + 0.05;
    }

    let totalbayar = totalbelanja - (totalbelanja * diskon);
    console.log(`Total yang harus dibayar: ${totalbayar}`);
}

hitungtotalbelanja(700000, true)