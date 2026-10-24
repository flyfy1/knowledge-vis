class Solution:
    def strobogrammaticInRange(self, low: str, high: str) -> int:
        pairs = [('0','0'), ('1','1'), ('6','9'), ('8','8'), ('9','6')]
        centers = ['0', '1', '8']
        total = 0
        def build(length, left, right, outer=True):
            nonlocal total
            if length == 0:
                value = left + right
                if len(value) == 1 or value[0] != '0':
                    if (len(value) > len(low) or (len(value) == len(low) and value >= low)) and (len(value) < len(high) or (len(value) == len(high) and value <= high)):
                        total += 1
                return
            if length == 1:
                for center in centers:
                    build(0, left, center + right, False)
                return
            for a, b in pairs:
                if outer and a == '0':
                    continue
                build(length - 2, left + a, b + right, False)
        for length in range(1, len(high) + 1):
            build(length, '', '', True)
        return total
