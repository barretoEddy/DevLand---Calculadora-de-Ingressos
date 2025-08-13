let currentVisitor = 0;
        let totalVisitors = 0;
        const visitorData = [];

        function startTicketProcess() {
            totalVisitors = parseInt(document.getElementById('ticketCount').value);
            
            if (isNaN(totalVisitors) || totalVisitors < 1) {
                alert('Por favor, insira um número válido de ingressos (mínimo 1).');
                return;
            }

            document.getElementById('main-form').classList.add('hidden');
            document.getElementById('ticket-forms').classList.remove('hidden');
            document.getElementById('total-visitors').textContent = totalVisitors;
            
            showVisitorForm(0);
        }

        function showVisitorForm(index) {
            currentVisitor = index;
            const formContainer = document.getElementById('current-form-container');
            formContainer.innerHTML = `
                <h3 class="text-lg font-medium text-gray-700 mb-3">Visitante ${index + 1}</h3>
                <div class="mb-4">
                    <label for="age" class="block text-sm font-medium text-gray-600 mb-1">Idade</label>
                    <input type="number" id="age" min="0" max="120" class="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="Idade do visitante">
                </div>
                <div class="flex items-center">
                    <input type="checkbox" id="student" class="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded">
                    <label for="student" class="ml-2 text-sm font-medium text-gray-600">Estudante</label>
                </div>
            `;
            document.getElementById('visitor-number').textContent = index + 1;
            
            if (currentVisitor === totalVisitors - 1) {
                document.getElementById('next-btn').textContent = 'Calcular Total';
                document.getElementById('next-btn').classList.remove('bg-blue-600', 'hover:bg-blue-700');
                document.getElementById('next-btn').classList.add('bg-green-600', 'hover:bg-green-700');
            }
        }

        function nextVisitor() {
            const age = parseInt(document.getElementById('age').value);
            const isStudent = document.getElementById('student').checked;
            
            if (isNaN(age) || age < 0) {
                alert(`Por favor, insira uma idade válida para o visitante ${currentVisitor + 1}.`);
                return;
            }
            
            visitorData[currentVisitor] = { age, isStudent };
            
            if (currentVisitor < totalVisitors - 1) {
                showVisitorForm(currentVisitor + 1);
            } else {
                calculateTotal();
            }
        }

        function calculateTotal() {
            let total = 0;
            let resultHTML = '';
            
            for (let i = 0; i < visitorData.length; i++) {
                const age = visitorData[i].age;
                const isStudent = visitorData[i].isStudent;
                
                if (isNaN(age) || age < 0) {
                    alert(`Por favor, insira uma idade válida para o visitante ${i + 1}.`);
                    return;
                }
                
                let price = 50.00;
                let discountReason = 'Ingresso Normal (R$ 50,00)';
                
                if (age < 2) {
                    price = 0.00;
                    discountReason = 'Gratuidade (menor de 2 anos)';
                } else if (age <= 12 || age >= 60 || isStudent) {
                    price = 25.00;
                    if (age <= 12) {
                        discountReason = 'Meia entrada infantil (R$ 25,00)';
                    } else if (age >= 60) {
                        discountReason = 'Meia entrada para idosos (R$ 25,00)';
                    } else {
                        discountReason = 'Meia entrada estudantil (R$ 25,00)';
                    }
                }
                
                total += price;
                
                resultHTML += `
                    <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                            <span class="font-medium">Visitante ${i + 1}</span>
                            <p class="text-sm text-gray-500">${age} anos, ${isStudent ? 'Estudante' : 'Não estudante'}</p>
                        </div>
                        <span class="price-badge px-3 py-1 rounded-full text-sm font-medium ${price === 0 ? 'bg-green-100 text-green-800' : price === 25 ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}">
                            ${discountReason}
                        </span>
                    </div>
                `;
            }
            
            document.getElementById('result-details').innerHTML = resultHTML;
            document.getElementById('total-price').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
            document.getElementById('ticket-forms').classList.add('hidden');
            document.getElementById('result-container').classList.remove('hidden');
        }

        function resetCalculator() {
            document.getElementById('ticketCount').value = '';
            document.getElementById('result-container').classList.add('hidden');
            document.getElementById('main-form').classList.remove('hidden');
        }