import { useState } from "react";
import {
  CardElement,
  useStripe,
  useElements,
  CardElement,
} from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { CreditCard, Lock } from "lucide-react";
import { toast } from "react-toastify";
import { toggleOrderStep } from "../store/slices/orderSlice";

const PaymentForm = () => {
  const clientSecret = useSelector((state) => state.order.paymentIntent);
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const dispatch = useDispatch();
  const navigateTo = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const CardElement = elements.getElement(CardElement);
    const { error, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: CardElement,
        },
      },
    );

    if(error){
      setErrorMessage(error);
    } else if(paymentIntent && paymentIntent.status === "succeeded"){
      toast.success("Payment Successful.");
      navigateTo("/")
    }

    setIsProcessing(false);
    dispatch(toggleOrderStep());
    dispatch()
  };
  return <></>;
};

export default PaymentForm;
