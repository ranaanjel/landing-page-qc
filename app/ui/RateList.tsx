"use client"

import { SetStateAction, useEffect, useState } from "react";
import { RateListCard } from "./RateListCard";

export function RateList() {

    let [dataList, setDataList] = useState<any[]>([])
    let [rationList, setRationList] = useState<any[]>([])
    let [vegList, setVegList] = useState<any[]>([])
    let [masalaList, setMasalaList] = useState<any[]>([])
    let [date, setDate] = useState("8 Mar - 14 Mar")
    useEffect(function () {

        let url = 'https://api.sheety.co/6b4cbafee90666b4f950d67905cf3946/rateList/sheet1';
        let rationArr: any[] = [];
        let vegArr: any[] = [];
        let masalaArr: any[] = [];

        fetch(url)
            .then((response) => response.json())
            .then(json => {

                json.sheet1.forEach((item: any) => {

                    if (item.id == 17) {
                        setDate(item.itemName)
                        return;
                    }

                    let newData = {
                        imageURL: item.imageUrl,
                        itemName: item.itemName,
                        mrp: item.mrp,
                        price: item.price,
                        quantity: item.quantity,
                        unit: item.unit
                    }

                    if (item.category == "vegetable") {
                        vegArr.push(newData);
                    } else if (item.category == "ration") {
                        rationArr.push(newData);
                    } else {
                        masalaArr.push(newData)
                    }

                })

            });

        // changing the data 
        setRationList(rationArr);
        setVegList(vegArr);
        setMasalaList(masalaArr);

        console.log(rationArr, vegArr, masalaArr)

        // changing the item list as per the category

    }, [])

    return <>
        <div className="md:px-24 px-5 md:mt-0 mb-4 -mt-5 md:text-3xl text-md font-light text-light">
            {/* // fetching the data here */}
            {date}
        </div>
        <div className="md:px-24 px-5  md:pt-0 md:py-10 py-2 flex flex-col md:flex-row gap-2 md:gap-10 justify-center items-center">
            <RateListCard title="Ration" description="Stock" imageURL="https://ik.imagekit.io/auctvhqov/_preorder-list_ration_stock_page_F5aOSMXDtS.png?updatedAt=1755440371651" list={rationList} bgBody="bg-[#38B6FF]" bgTitle="text-logo" >
            </RateListCard>

            <RateListCard title="Fresh" description="Vegetables" imageURL="https://ik.imagekit.io/auctvhqov/_banner_vegetable_toSC1SQLs1.png?updatedAt=1755440375960" list={vegList} bgBody="bg-[#85c178]" bgTitle="text-veg" >

            </RateListCard>

            <RateListCard title="Masala" description="Mania" imageURL="https://ik.imagekit.io/auctvhqov/_preorder-list_masala_page_jb5s9PMHp.png?updatedAt=1755440372356" list={masalaList} bgBody="bg-[#ff8385]" bgTitle="text-masala" >

            </RateListCard>
        </div></>
}
