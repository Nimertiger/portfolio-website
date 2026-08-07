x1  = F4
x2 = 58
x3 = 7A
x4 = 3B

y = FF F9
zz= 0C 9F
w =FF FF FF D8

L1:
eax = 00 00 00 F4
eax = FF FF FF 0C

L2:
eax = 00 00 00 00
eax = 00 00 00 58
eax = 00 00 00 88

L3:
eax = 00 00 00 00
eax = 00 00 00 7A
eax = 00 00 00 9F

L4:
eax = 00 00 00 00
eax = 00 00 00 3B
eax = 00 00 00 9F

L5:
eax = 00 00 00 00
eax = FF FF FF F9
eax = FF FF FF FC 
L5.2
eax = FF FF FF F9
eax = 00 00 00 49

L6:
eax = 00 00 00 00
eax = 00 00 0C 9F
eax = 00 00 0D 29

L7:
eax = 00 00 0D 29
eax = FF FF FF D8
eax = FF FF 00 00

8 tests passed ACCEPTED


###########################################

###########################################
TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
	; Your data goes here
	Mesg BYTE "Enter a positive number A: ",0
	Mesg2 BYTE "A^2: ",0

.code
main PROC
	; Your code goes here
	
	lea edx, Mesg;
	call WriteString;

	call ReadInt;

	mov ecx, eax;
	mov ebx, eax;
	mov eax, 0;
	call crlf;
	start:
		add eax, ebx;
		loop start
	lea edx, Mesg2;
	call WriteString;
	call WriteInt;
	




	exit
main ENDP
END main




***************************************************************

Rotate values 



TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
	; Your data goes here
	Mesg BYTE "Iteration ", 0
	seper BYTE " , ",0
	arrow BYTE " -> ",0
	v BYTE 1
	a BYTE 1
	b BYTE 2
	cc BYTE 3


.code
main PROC
	; Your code goes here
	mov ecx, 4;

	start:

		lea edx, Mesg;
		call WriteString;

		movzx eax, v;
		inc v;
	
		call WriteInt;

		lea edx, arrow;
		call WriteString;

		movzx eax, a;
		call WriteInt;
		lea edx, seper;
		call WriteString;		

		movzx eax, b;
		call WriteInt;
		lea edx, seper;
		call WriteString;

		movzx eax, cc;
		call WriteInt;
		call crlf;


		mov al, b;
		xchg al, a;
		xchg al, cc;
		xchg al, b;
	
		loop start
		
	exit
main ENDP
END main



*********************Pell Sequence****************************



TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
	; Your data goes here
	
	Mesg BYTE "Pell Sequence (First 10): ",0
	spc BYTE " ",0
	p0 DWORD 0
	p1 DWORD 1


.code
main PROC
	; Your code goes here
	lea edx, Mesg;
	call WriteString;

	mov eax, p0
	call WriteInt;

	lea edx, spc;
	call WriteString;


	mov ecx, 9;
	mov eax, 0;
	mov ebx, 0;

	
	pell:

		
		mov eax, p1;
		call WriteInt;
		lea edx, spc;
		call WriteString;

		add eax, p1;
		add eax, p0;

		mov ebx, p1;
		mov p0, ebx;
		mov p1, eax;
		

		loop pell
	




	
	exit
main ENDP
END main



