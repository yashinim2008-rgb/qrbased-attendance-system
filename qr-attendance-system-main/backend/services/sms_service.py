from twilio.rest import Client


ACCOUNT_SID = "YOUR_ACCOUNT_SID"
AUTH_TOKEN = "YOUR_AUTH_TOKEN"

TWILIO_NUMBER = "YOUR_TWILIO_NUMBER"



client = Client(
    ACCOUNT_SID,
    AUTH_TOKEN
)



def send_sms(phone, message):

    sms = client.messages.create(
        body=message,
        from_=TWILIO_NUMBER,
        to=phone
    )


    return sms.sid