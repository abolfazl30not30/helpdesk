"use client"
import { Button } from 'antd';
import {toastInfo} from "@/src/utils/toast";

export default function Home() {

    const info = () => {
        toastInfo("نمایش تست")
    };

    return (
    <div className="">
        <Button onClick={info} type="primary">
            نمایش تست
        </Button>
    </div>
  );
}
