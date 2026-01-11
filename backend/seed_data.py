from database import supabase
import json

# Data copied from data.ts
PETS = [
  {
    "id": 'buddy',
    "name": '布迪 (Buddy)',
    "species": 'dog',
    "age": '2岁',
    "distance": '2.5公里',
    "image": 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-yL4i12TlpfQM8E73Bke2kst6hmlxF5-9XRe2I87z5V1LCen00t3S9ccxEsVpk90gNoSduqYyHxRYCm4jvd9blwbDnFHNTNasxf4ZRC-M9k-NYW9qJ2R89_mTLM-0AMABhoU8Rzz-qbQE5ZAOom2A4R943embnvxTu_qIOJJizI9UVN4pxzXzFKDj36yiSY2U3Hl3kdgSFgFCCnHtGa153wioLVwjfuLs81qBFTgXu0EeIeE0v7fL_rxaSlwKnvui3WmXzCpWoNSH',
    "breed": '金毛混血',
    "gender": 'Male',
    "weight": '24公斤',
    "location": '洛杉矶',
    "status": 'available',
    "tags": ['已接种疫苗', '已绝育', '已植入芯片'],
    "description": 'Buddy是一个贪玩的小家伙，最喜欢长距离散步和挠肚皮。他在当地公园附近被发现时是一只流浪狗，但他对遇到的每一个人都表现出极大的热情和爱。他与其他狗狗相处非常融洽，对待孩子也特别温顺。',
    "shelter": {
      "name": '快乐爪印之家',
      "logo": 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3tQ1s4OJovRWGlS35ysWhEPMZU_sJLL5SSLfdL2pn_qiBBPVgMpmFxm1rz07pewMPYrEtTGaCkZdi3eevVTnQFhLMXNRqprX6AfAB2fIboCRWUiTVG6jRSH1CUDecT9SGdivGJqnO7sUf-QC9NbuG2idkS5TabeR4QHP-2mnrO7UJSB7afCEN5Qx7FFoTE3lh6BLoCOMWjpc2cGnswlogeq8sy4ypCijofdFaynK2FEz98cb4hu_97dBWSsrOW3PX692ckU1X8xD2',
      "note": 'Buddy对正向奖励和零食反应非常好。他正在寻找一个生活方式活跃的家庭！'
    },
    "themeColor": 'orange'
  },
  {
    "id": 'luna',
    "name": '露娜 (Luna)',
    "species": 'cat',
    "age": '6个月',
    "distance": '1.2公里',
    "image": 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_ODTd-LRyG5ctLdKUVkz3nuSynESLkCwcgis1NQeP9J6afPpu04AW4AOnYcE_QZ4m0IGK9xuUe5Yv8QPUvvyNIPTUBDZCeloSB71IyQwU6G5lT-6Iz9FzGANFLaR7mlISFelKQ9ObhPf861bcCCr9Xxpp0P31CnEYmG-yCno7yXmbVQEIkxcYrDCxnRTeeXNOhLMuS_01SyHMyDtDP-0OucpBe9Qi70XrOj5pSlLmvnc9KS6TQgAk9d0m9fl3gchlvzpF_i6Y0XUC',
    "location": '上海',
    "status": 'available',
    "tags": ['已接种疫苗'],
    "description": '露娜是一只非常甜美的小猫。',
    "shelter": {
      "name": '上海宠物救助中心',
      "logo": 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3tQ1s4OJovRWGlS35ysWhEPMZU_sJLL5SSLfdL2pn_qiBBPVgMpmFxm1rz07pewMPYrEtTGaCkZdi3eevVTnQFhLMXNRqprX6AfAB2fIboCRWUiTVG6jRSH1CUDecT9SGdivGJqnO7sUf-QC9NbuG2idkS5TabeR4QHP-2mnrO7UJSB7afCEN5Qx7FFoTE3lh6BLoCOMWjpc2cGnswlogeq8sy4ypCijofdFaynK2FEz98cb4hu_97dBWSsrOW3PX692ckU1X8xD2'
    },
    "themeColor": 'green'
  },
  {
    "id": 'max',
    "name": '马克思 (Max)',
    "species": 'rabbit',
    "age": '3岁',
    "distance": '4.0公里',
    "image": 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYLHmWmRUYjfEW7EdX7Krw1yCTvuBl9v_jpWamJ6ngqqSXUW4x27gcIvKUcCJQrbc_IEtySvgtgOdbCLny47AYPw9tgzlzN1j8HyNq4DvL6nqJseMofV8v289TewS0kuyEDoPNwLGKyIK4V_zo6R1-VPzyzTiX0pkWzczM6_eXgwsE3yWh9-On2stSvW6t6G8nvDWa8eDpW5KYlCjYo-IZQWdbD_ppI8Bochu6_8UksveVG8e8eqcJGJc0EpnqwYZeRF7eRDhCb52m',
    "location": '上海',
    "status": 'available',
    "tags": [],
    "description": 'Max 是一只安静的兔子。',
    "shelter": {
      "name": '小动物保护协会',
      "logo": 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3tQ1s4OJovRWGlS35ysWhEPMZU_sJLL5SSLfdL2pn_qiBBPVgMpmFxm1rz07pewMPYrEtTGaCkZdi3eevVTnQFhLMXNRqprX6AfAB2fIboCRWUiTVG6jRSH1CUDecT9SGdivGJqnO7sUf-QC9NbuG2idkS5TabeR4QHP-2mnrO7UJSB7afCEN5Qx7FFoTE3lh6BLoCOMWjpc2cGnswlogeq8sy4ypCijofdFaynK2FEz98cb4hu_97dBWSsrOW3PX692ckU1X8xD2'
    },
    "themeColor": 'green'
  },
  {
    "id": 'bella',
    "name": '贝拉 (Bella)',
    "species": 'dog',
    "age": '1岁',
    "distance": '0.8公里',
    "image": 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRzzJe7xBoH8lLOFd17QpTPqs0mpFUq_EJ9WfRDqD0E1BYPuEzRiujAU15Dz19CCNx14eA5Ptp1IabaoYy27Upk7MqJGh_WCBZbpetWB44oZIFj57y0Hv5Mnrk65rubarcIOnzt8TudHQG6jVxJxRszojnRyAFX83Ui7YEg8ZuwbfHRUEEdEnUzSFfI6pQ0ge0TjHpLebe_D6fkZGbyYpFT0qrZHZ6gMTsNS29haZJIJC-fys5YgGhsgC9dC2mNHoUmkE_cCNfw_6Q',
    "location": '上海',
    "status": 'available',
    "tags": ['已接种疫苗'],
    "description": 'Bella 充满活力！',
    "shelter": {
      "name": '爱心家园',
      "logo": 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3tQ1s4OJovRWGlS35ysWhEPMZU_sJLL5SSLfdL2pn_qiBBPVgMpmFxm1rz07pewMPYrEtTGaCkZdi3eevVTnQFhLMXNRqprX6AfAB2fIboCRWUiTVG6jRSH1CUDecT9SGdivGJqnO7sUf-QC9NbuG2idkS5TabeR4QHP-2mnrO7UJSB7afCEN5Qx7FFoTE3lh6BLoCOMWjpc2cGnswlogeq8sy4ypCijofdFaynK2FEz98cb4hu_97dBWSsrOW3PX692ckU1X8xD2'
    },
    "themeColor": 'green'
  }
]

def seed():
    print("Seeding data...")
    for pet in PETS:
        try:
            # Check if exists
            existing = supabase.table("pets").select("id").eq("id", pet["id"]).execute()
            if not existing.data:
                # Insert
                result = supabase.table("pets").insert(pet).execute()
                print(f"Inserted {pet['name']}")
            else:
                print(f"Skipped {pet['name']} (already exists)")
        except Exception as e:
            print(f"Error inserting {pet['name']}: {e}")

if __name__ == "__main__":
    seed()
